# Reglas para agentes

- Mantener la arquitectura App Router de Next.js.
- Modificar contenido y componentes con cambios pequeños y verificables.
- Respetar la separación entre rutas, layout, secciones y componentes reutilizables.
- Colocar documentación técnica en `docs/` y contenido estructurado en `content/`.
- Preparar el proyecto para internacionalización sin introducir una biblioteca
  de i18n hasta que exista un flujo concreto de traducción.
- Ejecutar la validación mínima después de cambios de código.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
