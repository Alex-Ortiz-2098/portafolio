# Guía de Personalización del Portfolio

Este documento lista **todos** los textos de ejemplo, placeholders, enlaces y archivos multimedia que debés reemplazar con tu información personal, indicando archivo, línea exacta y formato esperado.

---

## Resumen rápido

| Dato | Archivo | Línea(s) |
|---|---|---|
| Título y descripción de la pestaña (SEO) | `app/layout.tsx` | 10–11 |
| Nombre y apellido (Hero) | `components/portfolio.tsx` | 139 |
| Roles profesionales | `components/portfolio.tsx` | 140 |
| Descripción breve (Hero) | `components/portfolio.tsx` | 141 |
| Botón "Descargar CV" | `components/portfolio.tsx` | 142 |
| Ubicación (Hero) | `components/portfolio.tsx` | 143 |
| Bio / historia (Sobre mí) | `components/portfolio.tsx` | 147 |
| Foto personal y monograma (Sobre mí) | `components/portfolio.tsx` | 147 |
| Galería de valores (5 fotos + palabras) | `components/about-gallery.tsx` | 5–11 |
| Proyectos (título, descripción, puntos, tecnologías, video, enlaces) | `components/project-showcase.tsx` | 20–42 |
| Trayectoria (etapas, años, institución, fotos) | `components/timeline.tsx` | 16–20 |
| Email, teléfono, ubicación y redes (GitHub, LinkedIn, Otra) | `components/contact-details.tsx` | 4–11 |
| Copyright del Footer | `components/portfolio.tsx` | 155 |
| Assets (fotos, video, favicon, CV) | `public/` | — |

---

## Detalle por sección

### 1. Metadatos del sitio (pestaña del navegador)
- **Archivo**: `app/layout.tsx`
  - **Línea 10** (`title`): `'Portfolio personal | Proyectos y trayectoria'` → reemplazá por tu nombre y especialidad (texto corto, ej. `'Juan Pérez | Desarrollador Frontend'`).
  - **Línea 11** (`description`): `'Un espacio para compartir proyectos, experiencias y nuevas ideas.'` → descripción breve para buscadores (1 oración, máx. ~150 caracteres).

### 2. Inicio (Hero)
- **Archivo**: `components/portfolio.tsx`
  - **Línea 139** (Nombre y apellido): `[Tu nombre]` y `[Tu apellido]` → texto corto.
  - **Línea 140** (Roles): `[Rol 1]`, `[Rol 2]`, `[Rol 3]` → 3 etiquetas cortas separadas por `·`.
  - **Línea 141** (Descripción): `[Una breve descripción de quién sos y qué hacés]` → 1 o 2 líneas cortas.
  - **Línea 142** (Descargar CV): actualmente es `<span className="button button-outline" aria-disabled="true">Descargar CV ...</span>`. Para activarlo, cambiá el `<span>` por `<a className="button button-outline" href="/cv.pdf" download>` y colocá tu PDF en `public/cv.pdf`.
  - **Línea 143** (Ubicación): `[Ciudad, Provincia, País]` → texto corto.

### 3. Sobre mí y Galería
- **Archivo**: `components/portfolio.tsx`
  - **Línea 147** (Bio): reemplazá los dos párrafos `[Contá quién sos, qué te apasiona y cómo llegaste a hacer lo que hacés.]` y `[Compartí un poco sobre tu forma de trabajar, tus intereses y lo que te gustaría crear.]` por tu historia personal (2 párrafos cortos).
  - **Línea 147** (Foto personal / Monograma): reemplazá `[ ]` por tus iniciales (ej. `JP`) o reemplazá el bloque `.photo-placeholder` por una etiqueta `<img src="/tu-foto.jpg" alt="Tu nombre" />` con tu foto en `public/` (formato vertical recomendado, ej. 400×440 px o proporción 10:11).
- **Archivo**: `components/about-gallery.tsx`
  - **Líneas 5–11** (`photos`): 5 objetos con `{ foto, palabra, alt }`. Podés cambiar las rutas (`/gallery-*.webp` en `public/`), la palabra en mayúsculas que aparece al pasar el mouse (`EQUIPO`, `FORTALEZA`, etc.) y el texto alternativo `alt`.

### 4. Proyectos
- **Archivo**: `components/project-showcase.tsx`
  - **Líneas 20–42** (`projects`): la página principal muestra los **2 primeros** elementos de este array (`projects.slice(0, 2)`). Para cada proyecto completá:
    - `titulo`: actualmente `'[Proyecto 1]'`, `'[Proyecto 2]'` → nombre real del proyecto.
    - `subtitulo`: frase corta en cursiva dentro del visor.
    - `descripcion`: `[Una breve descripción del proyecto y el problema que ayuda a resolver.]` → 1 párrafo corto (2–3 líneas).
    - `puntos`: 3 strings breves con logros o características (`'[Una característica destacada del proyecto]'`, etc.).
    - `tecnologias`: `{ nombre: 'Tecnología', icono: Code2 }` → nombres reales de tu stack (ej. `React`, `Next.js`, `TypeScript`).
    - `imagen`: ruta en `public/` (ej. `'/project-preview.png'`, proporción 16:10 recomendada).
    - `video` *(opcional)*: ruta en `public/` (ej. `'/project-preview-demo.mp4'`).
    - `enlaceDemo` *(opcional)*: URL completa (`'https://...'`) para habilitar el botón **Ver proyecto**.
    - `enlaceCodigo` *(opcional)*: URL completa (`'https://github.com/...'`) para habilitar el botón **Código**.

### 5. Trayectoria
- **Archivo**: `components/timeline.tsx`
  - **Líneas 16–20** (`etapas`): completá cada etapa con:
    - `periodo`: `'[AÑO]'` → año o rango (ej. `'2024'`, `'2023 – Actualidad'`).
    - `titulo`: `'[Título o logro]'` → puesto, carrera o certificación.
    - `lugar`: `'[Institución o lugar]'` → empresa, universidad o plataforma.
    - `descripcion`: `'[Una breve descripción de esta etapa de tu recorrido.]'` → 2–3 líneas.
    - `etiquetas`: array de 2–3 palabras clave.
    - `foto` *(opcional)*: ruta en `public/` (ej. `'/timeline-stage.png'`).
    - `pieDeFoto` *(opcional)*: `'[Lugar / año]'` → texto corto sobre la foto.

### 6. Contacto y Footer
- **Archivo**: `components/contact-details.tsx`
  - **Líneas 4–11** (`contactInfo`):
    - `email`: tu correo (ej. `'tu@email.com'`).
    - `phone`: tu teléfono con código de país (ej. `'+54 9 11 ...'`).
    - `location`: `'[Ciudad, Provincia, País]'` → tu ubicación.
    - `github`: URL completa de tu perfil de GitHub (`'https://github.com/usuario'`). *También activa el botón **Ver más proyectos**.*
    - `linkedin`: URL completa de tu perfil de LinkedIn (`'https://linkedin.com/in/usuario'`). *También activa el botón **Ver más trayectoria**.*
    - `other`: URL adicional opcional.
- **Archivo**: `components/portfolio.tsx`
  - **Línea 155** (Footer): `© 2026 [Mi nombre]. Todos los derechos reservados.` → reemplazá `[Mi nombre]` por tu nombre completo.

---

## Assets en `public/`

Colocá tus archivos multimedia dentro de la carpeta `public/` y referencialos con `/` al inicio (ej. `/mi-foto.jpg`):

- **Foto personal**: `public/tu-foto.jpg` (recomendado ~800×880 px, vertical).
- **Galería (5 fotos)**: `public/gallery-team.webp`, `gallery-strength.webp`, `gallery-consistency.webp`, `gallery-collaboration.webp`, `gallery-curiosity.webp` (o tus propios nombres actualizando `components/about-gallery.tsx`).
- **Previsualizaciones de proyectos**: `public/project-preview.png` (proporción 16:10) y `public/project-preview-demo.mp4` (opcional, `.mp4` liviano).
- **Fotos de trayectoria**: `public/timeline-stage.png`.
- **CV en PDF**: `public/cv.pdf` (si activás el enlace en `components/portfolio.tsx`).
- **Favicon e íconos**: `public/icon.svg`, `public/icon-light-32x32.png`, `public/icon-dark-32x32.png`, `public/apple-icon.png`.

---

## Archivos que NO debés tocar

- `app/globals.css` (estilos, paletas de temas y animaciones)
- `components/portfolio-navigation.tsx` (barra de navegación escritorio y móvil)
- `components/theme-switcher.tsx` (selector de temas)
- `components/contact-form.tsx` (lógica y validación del formulario)
- `next.config.mjs`, `tsconfig.json`, `package.json`

---

## Checklist final

- [ ] Cambié `title` y `description` en `app/layout.tsx`.
- [ ] Reemplacé `[Tu nombre]`, `[Tu apellido]`, roles, descripción y ubicación en `components/portfolio.tsx`.
- [ ] Activé (si corresponde) el enlace de `Descargar CV` con `/cv.pdf` en `public/`.
- [ ] Completé la bio, iniciales/foto en `Sobre mí` y los datos de `components/about-gallery.tsx`.
- [ ] Reemplacé `[Proyecto 1]`, `[Proyecto 2]`, descripciones, puntos, tecnologías, imágenes/videos y enlaces en `components/project-showcase.tsx`.
- [ ] Reemplacé `[AÑO]`, `[Título o logro]`, `[Institución o lugar]` y descripciones en `components/timeline.tsx`.
- [ ] Completé `email`, `phone`, `location`, `github` y `linkedin` en `components/contact-details.tsx`.
- [ ] Reemplacé `[Mi nombre]` en el footer de `components/portfolio.tsx`.
- [ ] Verifiqué que no quedó ningún corchete `[...]` de ejemplo en la página.
