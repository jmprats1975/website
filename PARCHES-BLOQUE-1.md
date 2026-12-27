# Parches Bloque 1 — `www.e-ibz.com`

Sube primero los archivos de esta carpeta a la raíz `public_html/` de Hostinger:
- `robots.txt`
- `sitemap.xml`
- `.htaccess`
- `404.html`
- `aviso-legal.html` *(rellena los 3 campos amarillos `[COMPLETAR]` antes de subir)*
- `privacidad.html` *(rellena los 3 campos amarillos `[COMPLETAR]` antes de subir)*

Luego aplica estos cambios rápidos en tu proyecto local antes de hacer `npm run build`:

---

## 1. En `<head>` de las 6 páginas
Añade `canonical` y `og:image` (crea una imagen `og-eibz.png` de `1200×630` en `public/`):

```html
<!-- Cambia la URL en cada página (/, /servicios.html, /metodo.html, /laboratorio.html, /casos.html, /contacto.html) -->
<link rel="canonical" href="https://www.e-ibz.com/">
<meta property="og:image" content="https://www.e-ibz.com/og-eibz.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

---

## 2. En `<header>` y `<footer>` (plantilla compartida)

```html
<!-- Al principio del <body> -->
<a href="#contenido" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#141A26] focus:px-4 focus:py-2 focus:text-white">
  Saltar al contenido principal
</a>

<!-- En el logo del header -->
<a href="index.html" aria-label="e-IBZ — Inicio">
  <svg aria-hidden="true" ...>...</svg>
</a>

<!-- En el <footer>, añade los dos enlaces legales -->
<a href="aviso-legal.html">Aviso legal</a>
<a href="privacidad.html">Privacidad</a>
```

- Añade `aria-hidden="true"` a todos los `<svg>` decorativos (iconos, flechas y miniaturas).

---

## 3. Encabezados (`<h1>`) en 4 páginas
- **`metodo.html`**: cambia el primer `<h2>` titular por `<h1 id="contenido" tabindex="-1">`.
- **`laboratorio.html`**: cambia `<h2>Diseña tu mezcla de marca...</h2>` por `<h1 id="contenido" tabindex="-1">...</h1>`.
- **`casos.html`**: cambia `<h2>Del caos visual a la claridad que convierte</h2>` por `<h1 id="contenido" tabindex="-1">...</h1>`.
- **`servicios.html`**: cambia los `<h3>` que siguen directamente al `<h1>` por `<h2>` (para eliminar el salto `h1 → h3`).

---

## 4. Vídeo AR en `laboratorio.html`
Añade `muted` y `aria-label` al `<video>` de la cámara AR:

```html
<video autoplay playsinline muted aria-label="Vista previa de cámara para práctica AR">
```

---

## 5. CSS global (`src/main.css` o hoja principal)

```css
/* Respetar preferencia de movimiento reducido (quita la clase scroll-smooth de <html>) y activar transiciones MPA */
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  @view-transition { navigation: auto; }
  .animate-arrow-red { /* mueve aquí tu regla animation original */ }
}

/* Tipografía equilibrada */
h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; }
```
