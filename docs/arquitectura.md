# Arquitectura del portafolio

## Resumen

El proyecto usa Next.js con App Router y React. Mantiene el contenido visual,
los componentes y los recursos estáticos separados para permitir nuevas páginas
y futuras versiones en varios idiomas.

## Carpetas principales

- `app/`: rutas, layouts y estilos globales.
- `components/layout/`: navegación, tema y componentes de estructura general.
- `components/sections/`: secciones visibles del portafolio.
- `components/ui/`: componentes reutilizables de interfaz.
- `content/`: datos y contenido estructurado del sitio.
- `public/`: imágenes, vídeos y recursos servidos directamente.
- `docs/`: documentación técnica y decisiones del proyecto.

## Convenciones

- Una ruta de `app/` debe coordinar componentes, no contener lógica extensa.
- Las secciones deben agrupar una parte completa de la interfaz.
- Los componentes reutilizables deben evitar dependencias con una sección concreta.
- Los textos y datos que puedan traducirse deben salir progresivamente de los
  componentes y ubicarse en `content/`.
- Los recursos de una sección pueden organizarse dentro de subcarpetas de
  `public/`.

## Preparación para varios idiomas

Las versiones por idioma tendrán la misma estructura y contenido equivalente,
con traducciones estáticas mantenidas en el repositorio. Cuando se implemente,
se recomienda usar segmentos de ruta `app/[lang]/` y diccionarios TypeScript
compartidos por los componentes.

Ejemplo futuro:

```text
messages/
  es.ts
  en.ts
```

No se requiere CMS ni contenido dinámico para este caso. Ver
[`idiomas.md`](./idiomas.md) para el enfoque y el comportamiento del selector.
