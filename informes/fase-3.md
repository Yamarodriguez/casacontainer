# Fase 3 — Diseño (1 de diciembre de 2026)

Estado: local, sin commit. **`npm run todo` y `npm run todo:visual` a 0. Diseño aprobado por el usuario el 01-12-2026.**

## Qué se pidió
«Como está pero la estructura más limpia y más profesional; no modificar textos ni nada.»

## Qué se ha hecho
- **Mismos colores**, ordenados en una paleta (`public/diseno/base.css`): azul de las tarjetas (#256091), títulos amarillos (#FEFF21) y naranjas, botones azules (#0D2EE7) y grises. `scripts/estilos-diseno.mjs` pasa el color de cada bloque del original a esa paleta (6.171 reglas).
- **Mismas letras**: Akshar en los titulares y Quicksand en el texto (las del original, servidas desde la propia web).
- **Más limpio**: sin el paisaje de fondo; hoja blanca centrada; márgenes y espacios iguales; todos los botones iguales; tarjetas de fotos iguales (misma proporción, borde fino y efecto al pasar); barra superior con el correo, como el original; «Presupuesto» destacado en la cabecera.
- **Tabla de contenidos** en un recuadro plegable; **pestañas de países** de la portada como lista desplegable; **preguntas frecuentes** con su icono.
- **Móvil**: menú a pantalla completa; tarjetas de dos en dos; migas en una línea.
- **Legibilidad**: el naranja se ha oscurecido un poco sobre blanco y se aclara sobre azul; en bloques claros el texto va oscuro y en los oscuros, blanco. Contraste 0 fallos.
- Las bandas grandes en azul eléctrico pasan al azul de las tarjetas; el eléctrico queda para botones y enlaces.

## Comprobaciones
| | Resultado |
|---|---|
| npm run todo | 0 (validador, encabezados, contenido, SEO, maquetación: 61.402 elementos iguales) |
| npm run todo:visual (13 tipos de página a 1400 y 390 px) | 0 404, 0 contraste, 0 desbordes; 21 textos sobre foto revisados a mano |

- Fotos rotas del original en /planos/ (chat.openai.com): reconocidas como fallo conocido.
- `visual.mjs` espera a que cargue la página y no a que se calle la red (los vídeos de YouTube no paran).

## Capturas
`informes/diseno/*.jpg` (recortes) y `capturas/visual/` (páginas enteras).
La copia de la web vieja se puede ver en local con el servidor de `.claude/launch.json` («web-vieja», puerto 4400).
