# Evaluación móvil — Inicio (Hero)

## Resumen

El Hero ahora da prioridad visual al nombre: llega a unos 82 px a 482 px de ancho, manteniendo el degradado serif.
La descripción queda en texto normal de 16 px y el rol recupera el acento coral con una base oscura para conservar contraste.
El contenido empieza a 12dvh, reserva espacio inferior para los controles y evita el choque entre el indicador y la navegación.
La verificación en navegador cubrió 360, 390, 482 y 1365 px; falta confirmar safe areas y aspecto en el Motorola físico.

## Tamaños y estado

| Elemento | Tamaño actual (px) | Recomendado | Estado (OK / Mejorar) |
|---|---:|---|---|
| «HOLA, SOY» | 10 px; tracking 1,9 px; opacidad 0,6 | Detalle decorativo, subordinado al nombre | OK |
| Nombre «Alex Ortiz» | 61,2 / 66,3 / 82,0 px a 360 / 390 / 482; línea 1,03; tracking −0,045em | Dominante; escala fluida y serif | OK |
| Rol rotativo | 19 px; línea 26,6 px; Playfair 500; `var(--acento)`; cápsula oscura | Coral/naranja del tema con contraste ≥4,5:1 | OK |
| Descripción | 16 px; línea 24,8 px; caja oración; tracking normal; ancho 32ch (320 px a 360 y ≈339 px desde 390); tres líneas | 15–16 px, centrada, gris claro y máximo ≈32ch | OK |
| «Conectemos» | 177 × 52 px aprox. a 482; se apila en anchos 360/390 | Alto mínimo 48 px | OK |
| «Descargar CV» | 184 × 52 px aprox. a 482; se apila en anchos 360/390 | Alto mínimo 48 px | OK |
| Indicador «DESLIZÁ…» | 14 px; objetivo 44 px de alto | Separado de la barra y zona táctil ≥44 px | OK |
| Barra inferior | 64 px de alto; enlaces 48 × 48 px | Mantener ≥44 × 44 px por enlace | OK |

Los valores responsive se leyeron del navegador con CSS viewport de 360 × 922, 390 × 922, 482 × 922 y 1365 × 900. Las medidas con “aprox.” pueden variar por el redondeo del viewport y las métricas de fuente.

## Tipografía y contraste

Se asume el tema inicial Marea: fondo `#14213D`, texto claro `#F4EDE0` y acento coral `#FF6B5B`.

- **Nombre:** el degradado existente va de `#F4EDE0` a una mezcla al 68 %; incluso en el extremo tenue del resplandor conserva aproximadamente 4:1. Por su tamaño (82 px en el viewport de referencia), supera el mínimo AA de texto grande.
- **Descripción:** `#D6D6D6` sobre el fondo plano da aprox. 11:1 y sobre el punto más intenso estimado del resplandor, **5,34:1**. Pasa AA para texto normal.
- **Rol:** `#FF6B5B` vuelve a ser el color del texto; la cápsula usa el fondo oscuro del tema al 88 %. Sobre el punto más intenso estimado, la relación combinada es aprox. **5,37:1**. Pasa AA para texto normal.
- **HOLA, SOY:** es intencionalmente pequeño y atenuado (10 px, opacidad 0,6); funciona como detalle, no como texto de lectura.
- **CTA primario:** conserva texto `#14213D` sobre `#FF6B5B`, aprox. **5,7:1**.

Los contrastes sobre gradientes son estimaciones, porque varían según la posición exacta y la superposición de los fondos. Cambiar el tema también cambia los colores.

## Qué está bien

- El nombre es claramente el elemento dominante y crece con `clamp()` según el ancho.
- El rol recupera el coral del tema y mantiene su tipografía serif; la superficie oscura ayuda a sostener el contraste.
- La descripción ya no usa mayúsculas forzadas ni tracking amplio, y su bloque queda centrado y limitado a 32ch.
- El padding superior usa `12dvh` más safe area; el Hero móvil usa `100dvh`. El indicador queda 12 px por encima de la barra inferior en la emulación sin safe inset.
- Los botones conservan 52 px de alto. A 360 y 390 px se apilan sin desbordarse; a 482 px caben juntos.
- La descripción conserva alto reservado: su medida oculta y la caja visible midieron 74,36 px, lo que evita saltos al teclear.
- Se mantiene la lógica de rotación/fade y tecleo; con `prefers-reduced-motion: reduce` la descripción se completa y el rol no rota.

## Qué mejorar

- No queda una corrección pendiente dentro de los requisitos de estilo y viewport de esta revisión.
- Confirmar en el Motorola físico que el navegador proporciona los insets de safe area esperados y que las barras dinámicas conservan el espacio previsto.

## Dudas o supuestos

- La comprobación de viewport se realizó en Chromium, no en hardware Motorola. En el navegador de prueba hay scrollbar vertical; la página no presenta desplazamiento horizontal de documento a 360 px.
- Se asumió el tema inicial Marea para los cálculos de contraste; los otros temas no se midieron.
- El nombre se limita a ≈82 px a 482 px por el máximo de `5.5rem` (88 px), y el escritorio conserva su regla de tamaño previa.
- El efecto normal de tecleo y el cambio de rol permanecen en el componente sin cambios; el navegador puede limitar temporizadores en segundo plano.
