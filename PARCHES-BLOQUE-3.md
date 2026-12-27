# Parches Bloque 3 — Pestañas, `aria-live`, Formulario `contacto.html` y Móvil (`www.e-ibz.com`)

Todos los fragmentos siguen **Modern Web Guidance** con *fallbacks* listos para producción.

---

## 1. Pestañas accesibles con teclado (`servicios.html`, `metodo.html`, `laboratorio.html`)

### HTML recomendado
- Usa `<button type="button">` con `id` y `aria-selected`.
- Enlaza cada panel con `aria-labelledby` apuntando al `id` de su pestaña (no hace falta `aria-controls`).
- Usa `focusgroup="tablist nomemory"` + `focusgroupstart` en la pestaña activa, y `hidden="until-found"` en los paneles inactivos (en Safari degrada de forma segura a `hidden`).

```html
<div class="tabs">
  <div role="tablist" focusgroup="tablist nomemory" aria-label="Servicios de e-IBZ">
    <button type="button" role="tab" id="tab-oratoria" aria-selected="true" focusgroupstart>
      01. Oratoria
    </button>
    <button type="button" role="tab" id="tab-redes" aria-selected="false" tabindex="-1">
      02. Redes Sociales
    </button>
    <button type="button" role="tab" id="tab-redaccion" aria-selected="false" tabindex="-1">
      03. Textos y Redacción
    </button>
    <button type="button" role="tab" id="tab-ia" aria-selected="false" tabindex="-1">
      04. Consultoría en IA
    </button>
  </div>

  <div role="tabpanel" aria-labelledby="tab-oratoria">
    <!-- Contenido del panel activo -->
  </div>
  <div role="tabpanel" aria-labelledby="tab-redes" hidden="until-found">
    <!-- Contenido del panel 2 -->
  </div>
</div>
```

### CSS (indicador resistente a modo de alto contraste)
```css
[role="tab"] {
  position: relative;
}

[role="tab"][aria-selected="true"]::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  border-block-end: 3px solid currentColor;
}
```

### JS (navegación con flechas `ArrowLeft` / `ArrowRight` / `Home` / `End` + sincronización)
En `servicios.html`, al cambiar la URL (`?servicio=`) y mostrar vídeos, conviene activar el panel al pulsar `Enter`/`Space` o al hacer clic (evitando cambiar vídeo/URL en cada pulsación de flecha):

```js
document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i === -1) return;

    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;

    e.preventDefault();
    tabs.forEach((t, idx) => t.setAttribute('tabindex', idx === next ? '0' : '-1'));
    tabs[next].focus();
  });
});
```

- **Detalle en `metodo.html`:** junta los dígitos en un solo texto (`FASE 01 / 03` en vez de `FASE 0 1 / 03`).

---

## 2. Anuncios `aria-live` (`laboratorio.html` y `metodo.html`)

Añade una única región oculta visualmente antes de `</body>` para anunciar cambios de patrón 3×3, fase o escenario AR (sin anunciar cada segundo del cronómetro):

```html
<div id="live-status" class="sr-only" aria-live="polite"></div>
```

```js
const liveStatus = document.getElementById('live-status');
function announce(message) {
  if (!liveStatus) return;
  liveStatus.textContent = '';
  requestAnimationFrame(() => {
    liveStatus.textContent = message;
  });
}

// Ejemplos al pulsar botones en laboratorio.html o metodo.html:
// announce('Patrón cargado: Cruz de Marca.');
// announce('Fase 02 de 03 seleccionada.');
// announce('Cronómetro AR reiniciado y cubo centrado.');
```

---

## 3. Formulario accesible (`contacto.html`)

### HTML (autorrelleno, validación nativa, honeypot seguro y privacidad)
Quita `novalidate` del `<form>` (o mantén el foco manual al primer error si validas por JS) y enlaza cada campo a su mensaje de error con `data-error` (no con `aria-describedby` fijo en el HTML, para que los lectores no lean errores ocultos al cargar):

```html
<form id="contact-form" action="./enviar.php" method="POST">
  <!-- Honeypot antispam oculto para teclado y lectores -->
  <div class="sr-only" aria-hidden="true">
    <label for="website">No rellenar</label>
    <input id="website" name="website" type="text" tabindex="-1" autocomplete="off">
  </div>

  <div class="field">
    <label for="contact-nombre">Nombre o Entidad <span aria-hidden="true">*</span></label>
    <input
      id="contact-nombre"
      name="nombre"
      type="text"
      required
      maxlength="120"
      autocomplete="name"
      enterkeyhint="next"
      data-error="error-nombre"
      placeholder="Tu nombre o empresa"
    >
    <p id="error-nombre" class="error-msg">Indica tu nombre o el de tu entidad.</p>
  </div>

  <div class="field">
    <label for="contact-email">Correo electrónico <span aria-hidden="true">*</span></label>
    <input
      id="contact-email"
      name="email"
      type="email"
      required
      maxlength="254"
      inputmode="email"
      autocomplete="email"
      autocorrect="off"
      autocapitalize="none"
      spellcheck="false"
      enterkeyhint="next"
      data-error="error-email"
      placeholder="tu@correo.com"
    >
    <p id="error-email" class="error-msg">Introduce un correo electrónico con formato nombre@dominio.com.</p>
  </div>

  <div class="field">
    <label for="contact-area">¿Qué cara del cubo quieres resolver primero?</label>
    <select id="contact-area" name="area">
      <option value="Identidad Digital Integral">Identidad Digital Integral</option>
      <option value="Oratoria e Impacto">Oratoria e Impacto</option>
      <option value="Gestión de Redes Sociales">Gestión de Redes Sociales</option>
      <option value="Textos y Redacción Profesional">Textos y Redacción Profesional</option>
      <option value="Consultoría en IA">Consultoría en IA</option>
    </select>
  </div>

  <div class="field">
    <label for="contact-mensaje">Cuéntanos tu reto <span aria-hidden="true">*</span></label>
    <textarea
      id="contact-mensaje"
      name="mensaje"
      required
      maxlength="3000"
      data-error="error-mensaje"
      placeholder="¿Qué quieres mejorar en tu comunicación o presencia web?"
    ></textarea>
    <p id="error-mensaje" class="error-msg">Cuéntanos brevemente tu reto antes de enviar.</p>
  </div>

  <div class="field-check">
    <input id="contact-privacidad" name="privacidad" type="checkbox" required data-error="error-privacidad">
    <label for="contact-privacidad">
      He leído y acepto la <a href="/privacidad.html">Política de Privacidad</a>.
    </label>
    <p id="error-privacidad" class="error-msg">Debes aceptar la política de privacidad para enviar la consulta.</p>
  </div>

  <button type="submit">Solicitar consultoría</button>
</form>
```

### CSS (`:user-invalid` — muestra errores solo tras interactuar)
```css
.error-msg {
  display: none;
  color: #B91C1C;
  font-size: 0.875rem;
  margin-block-start: 0.25rem;
}

:is(input, select, textarea):is(:user-invalid, .user-invalid-fallback) {
  border-color: #DC2626;
}

:is(input, select, textarea):is(:user-invalid, .user-invalid-fallback) ~ .error-msg {
  display: block;
}

:is(input, select, textarea):user-valid {
  border-color: #16A34A;
}
```

### JS (sincronización de `aria-invalid`, `aria-describedby` y región `aria-live`)
```js
const form = document.getElementById('contact-form');
if (form) {
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'sr-only';
  document.body.append(announcer);

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea') || el.tabIndex === -1) return;
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(el, invalid);

    if (invalid && announce && el.dataset.error) {
      const msg = document.getElementById(el.dataset.error)?.textContent?.trim();
      if (msg) {
        announcer.textContent = '';
        setTimeout(() => { announcer.textContent = msg; }, 300);
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  form.addEventListener('blur', (e) => {
    if (!CSS.supports('selector(:user-invalid)') && e.target.checkValidity) {
      e.target.classList.toggle('user-invalid-fallback', !e.target.validity.valid);
    }
    syncAria(e.target, true);
  }, true);

  form.addEventListener('input', (e) => {
    if (!CSS.supports('selector(:user-invalid)') && e.target.checkValidity) {
      e.target.classList.toggle('user-invalid-fallback', !e.target.validity.valid);
    }
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });

  form.addEventListener('change', (e) => syncAria(e.target, true), true);

  form.addEventListener('invalid', (e) => {
    e.target.classList.add('user-invalid-fallback');
    syncAria(e.target);
  }, true);
}
```

---

## 4. Cabecera de la tarjeta hero en `375px` (`index.html`)

Evita que `www.e-ibz.com · Eivissa` se recorte (`Eivis...`) usando una *Container Query* sobre la tarjeta:

```css
.hero-cube-card {
  container-type: inline-size;
}

.hero-cube-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

@container (max-width: 420px) {
  .hero-cube-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
```
