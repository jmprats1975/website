# Parches Bloque 2 — Vídeos, Menú Móvil y Navegación MPA (`www.e-ibz.com`)

Todos los fragmentos siguen **Modern Web Guidance** con *fallbacks* seguros para Safari y Firefox.

---

## 1. Vídeos (`index.html`, `servicios.html`, `laboratorio.html`)

### A) Vídeo explicativo del hero en `index.html` (above-the-fold)
- No pongas `loading="lazy"` (está visible al cargar).
- Sustituye `#t=0.5` por un `poster` ligero (WebP/AVIF) y añade `width`, `height`, `<track>` de subtítulos y transcripción.

```html
<!-- En <head> de index.html (si el vídeo es el elemento principal visible) -->
<link rel="preload" as="image" href="/poster-video-eibz.webp" fetchpriority="high">

<!-- En el hero de index.html -->
<video
  controls
  playsinline
  width="1280"
  height="720"
  poster="/poster-video-eibz.webp"
  preload="metadata"
  class="w-full h-auto rounded-xl"
>
  <source src="/video_explicativo_eibz.webm" type="video/webm">
  <source src="/video_explicativo_eibz.mp4" type="video/mp4">
  <track src="/subtitulos-eibz.vtt" kind="captions" srclang="es" label="Español" default>
</video>

<details class="mt-2 text-sm text-slate-600">
  <summary class="cursor-pointer font-medium">Ver transcripción del vídeo</summary>
  <p class="mt-2">
    [Pega aquí la transcripción literal de los 30 segundos del vídeo explicativo.]
  </p>
</details>
```

### B) Vídeos en `servicios.html` (duplicado + carga diferida)
1. **Elimina la segunda instancia duplicada** de `video_oratoria.mp4` en el DOM.
2. En los vídeos secundarios o dentro de pestañas ocultas, usa `loading="lazy"` + `preload="none"` + dimensiones y `poster`:

```html
<video
  controls
  playsinline
  loading="lazy"
  preload="none"
  width="1280"
  height="720"
  poster="/poster-oratoria.webp"
  class="w-full h-auto rounded-xl"
>
  <source src="/video_oratoria.webm" type="video/webm">
  <source src="/video_oratoria.mp4" type="video/mp4">
  <track src="/subtitulos-oratoria.vtt" kind="captions" srclang="es" label="Español">
</video>
```

**Fallback opcional (Safari / Firefox) si quieres diferir también la descarga del `poster`:**

```js
if (!Object.hasOwn(HTMLMediaElement.prototype, 'loading')) {
  const observer = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const v = entry.target;
      if (v.dataset.poster) {
        v.poster = v.dataset.poster;
        delete v.dataset.poster;
      }
      obs.unobserve(v);
    }
  }, { rootMargin: '200px 0px' });

  document.querySelectorAll('video[loading="lazy"][poster]').forEach((v) => {
    v.dataset.poster = v.getAttribute('poster');
    v.removeAttribute('poster');
    observer.observe(v);
  });
}
```

### C) Vídeo de cámara AR en `laboratorio.html`
Añade `muted` (requisito para que `autoplay` no se bloquee) y `aria-label`:

```html
<video
  autoplay
  playsinline
  muted
  width="720"
  height="1280"
  aria-label="Vista previa de cámara para práctica AR"
></video>
```

---

## 2. Menú móvil accesible (cierre con `Escape` y Popover nativo)

### Opción A — Recomendada: Popover nativo (`popover="auto"`)
Un solo `<nav>`, cierre automático con `Escape` y al clicar fuera, sin z-index frágiles:

```html
<nav aria-label="Principal" class="site-nav">
  <button
    type="button"
    class="menu-button lg:hidden"
    popovertarget="site-menu"
    popovertargetaction="toggle"
    aria-controls="site-menu"
    aria-label="Abrir menú"
  >
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  </button>

  <ul id="site-menu" popover="auto" class="site-menu">
    <li><a href="servicios.html?servicio=redaccion">Textos</a></li>
    <li><a href="servicios.html?servicio=redes">Redes Sociales</a></li>
    <li><a href="servicios.html?servicio=oratoria">Oratoria</a></li>
    <li><a href="metodo.html">Método y Guía</a></li>
    <li><a href="laboratorio.html">Laboratorio</a></li>
    <li><a href="casos.html">Casos</a></li>
    <li><a href="contacto.html">Diagnóstico</a></li>
  </ul>
</nav>
```

```css
.menu-button {
  anchor-name: --menu-button;
}

.site-menu[popover] {
  position: fixed;
  inset: auto;
  /* Fallback sin CSS Anchor Positioning */
  inset-block-start: 4.75rem;
  inset-block-start: anchor(--menu-button bottom);
  inset-inline-end: 1rem;
  inline-size: min(85dvw, 20rem);
  max-block-size: calc(100dvh - 6rem);
  overflow: auto;
  margin-block-start: 0.5rem;
  padding: 1rem;
  border: 1px solid #E2E8F0;
  border-radius: 1rem;
  background: #FFFFFF;
  box-shadow: 0 16px 40px rgba(20, 26, 38, 0.14);
}

/* Marcar la página activa (añade aria-current="page" al enlace actual) */
.site-menu a[aria-current="page"] {
  font-weight: 700;
  border-block-end: 2px solid #16A34A;
}

/* Fallback antes de cargar el polyfill en navegadores antiguos */
@supports not selector(:popover-open) {
  [popover]:not(.\:popover-open) {
    display: none;
  }
}
```

```js
// Carga el polyfill solo en navegadores antiguos sin Popover API
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('@oddbird/popover-polyfill');
}

// Quita el atributo popover en escritorio (>=1024px) para mostrar el menú en línea
const desktop = window.matchMedia('(min-width: 1024px)');
const siteMenu = document.getElementById('site-menu');
const syncMenu = (isDesktop) => {
  if (isDesktop) siteMenu.removeAttribute('popover');
  else siteMenu.setAttribute('popover', 'auto');
};
syncMenu(desktop.matches);
desktop.addEventListener('change', (e) => syncMenu(e.matches));
```

### Opción B — Parche mínimo sobre tu menú JS actual (si no quieres cambiar el HTML todavía)
Añade este listener donde inicializas el botón del menú para cerrar con `Escape` y devolver el foco:

```js
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu(); // tu función actual de cierre
    menuButton.focus();
  }
});
```

---

## 3. Navegación casi instantánea entre páginas (`Speculation Rules`)

Añade este bloque antes de `</body>` en tus 6 páginas HTML estáticas (mejora progresiva; los navegadores que no lo soporten lo ignoran sin error):

```html
<script type="speculationrules">
  {
    "prefetch": [
      {
        "where": {
          "and": [
            { "href_matches": "/*" },
            { "not": { "href_matches": "/enviar.php" } }
          ]
        },
        "eagerness": "eager"
      }
    ],
    "prerender": [
      {
        "where": {
          "and": [
            { "href_matches": "/*" },
            { "not": { "href_matches": "/enviar.php" } }
          ]
        },
        "eagerness": "moderate"
      }
    ]
  }
</script>
```
