# Cambios del Hero — Inicio

Se ajustó únicamente el Hero en `app/globals.css`. No se cambió la lógica del componente ni la configuración del proyecto.

## Cambios realizados

| Propiedad | Antes | Ahora |
|---|---|---|
| Nombre | Tamaño efectivo menor en móvil y jerarquía insuficiente | `clamp(3.5rem, 17vw, 5.5rem)`: aprox. 61,2 px a 360, 66,3 px a 390 y 82 px a 482; serif y degradado existentes |
| «HOLA, SOY» | Más grande y más presente | 10 px, opacidad 0,6; detalle subordinado |
| Rol | Color no alineado con el acento previo | 19 px, serif, `var(--acento)` (Marea: `#FF6B5B`) y cápsula oscura para mejorar contraste |
| Descripción | 10 px efectivos en la regla móvil, mayúsculas y espaciado amplio | 16 px, caja oración, `#D6D6D6`, tracking normal, centrada y limitada a 32ch |
| Posición y espacio | Bloque centrado verticalmente; el indicador podía acercarse a la navegación | `100dvh`, alineación superior, padding de `12dvh` más safe area, espacio inferior y separación del indicador |
| Acciones | Distribución menos adaptable | Se conserva `min-height: 52px`; se apilan cuando no caben y se muestran en fila a 482 px |
| Animaciones | Rotación/fade de roles y tecleo existentes | Se conservaron, junto con `prefers-reduced-motion` y el alto reservado para la descripción |

Las reglas principales están en [app/globals.css](/home/alex/Documentos/Portafolio/Portafolio/app/globals.css): estilos base del Hero alrededor de las líneas 41–62 y ajustes móviles alrededor de las líneas 220–249. La lógica intacta está en [components/portfolio.tsx](/home/alex/Documentos/Portafolio/Portafolio/components/portfolio.tsx).

## Verificación visual

| Viewport | Resultado |
|---|---|
| 360 × 922 | Nombre ≈61 px; botones apilados, cada uno de ≈52 px de alto; sin desbordamiento horizontal del documento; indicador separado ≈12 px de la barra |
| 390 × 922 | Nombre ≈66 px; botones apilados; indicador separado ≈12 px de la barra |
| 482 × 922 | Nombre ≈82 px; botones en una fila, ≈52 px de alto; indicador termina cerca de y=835 y la barra comienza cerca de y=847 |
| 1365 × 900 | Se conserva el diseño centrado de escritorio; los ajustes específicos de móvil no aplican |

En Marea, el contraste estimado de la descripción en el punto más claro del resplandor es ≈5,34:1; el del rol sobre la cápsula oscura es ≈5,37:1. Ambos superan 4,5:1. Con movimiento reducido, la descripción se completa y la rotación del rol se detiene.

La verificación se hizo en Chromium emulando los viewports, no en el Motorola físico. Conviene confirmar en el dispositivo la interacción con las barras dinámicas del navegador y los safe insets reales.
