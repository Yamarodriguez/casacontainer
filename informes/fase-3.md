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

## Cambio del 02-12-2026: vuelta al aspecto de la web de ahora
El usuario, al ver la web nueva: «está más feo que la verdadera el diseño». Elige «todo en general» y «volver a la de ahora».

Estado: **commit en main y subido a GitHub el 02-12-2026; sin publicar en Netlify.** `npm run todo` y `npm run todo:visual` a 0.

- **Estilos originales de WordPress tal cual** (tema OceanWP, Elementor y sus plugins, fuentes y la hoja de cada página): `scripts/estilos-originales.mjs` los monta en `public/original/` desde `estilos-wordpress/`. Solo cambian las direcciones (a `/img/` y `/original/`). Faltaba la hoja general de Elementor (`post-10.css`): bajada de la web viva el 02-12-2026.
- **Cabecera, pie y envoltorios con el mismo marcado que OceanWP**: correo arriba, fondo de paisaje, hoja blanca de 942 px, logo grande centrado, menú debajo con desplegables, botón «Menú» en el móvil, pie con el logo y los textos legales. Pestañas de países y tabla de contenidos, con su marcado original.
- Lo que hacían los scripts de WordPress, en pequeño: `public/original/web.js`. Lo poco añadido encima: `public/original/puente.css` (sin colores ni letras nuevos).
- **Diferencias que quedan**: no hay lupa de búsqueda (la web nueva no tiene buscador); no sale «Copyright - WordPress Theme by OceanWP» (ya no es WordPress); las migas no se ven (siguen en los datos para Google), como ahora.
- **Comparación medida** (`npm run comparar:aspecto`, con la web nueva y `npm run web-de-ahora` en marcha): 12 páginas a 1400 y 390 px, misma posición, tamaño, letra y color de cada bloque; las alturas de página difieren menos de 50 px (el pie, sin la línea de copyright). Detalle en `informes/aspecto.json`.
- **Contraste**: los colores de siempre (enlaces naranjas sobre blanco, pestaña verde…) tienen poco contraste. Se mantienen por petición del usuario y se apuntan en `fallos-original.json → contraste_original` (comprobados en la copia de la web de ahora con `borradores/pares.mjs`).
- **134 textos sobre foto** (bandas con foto de fondo, como en el original): sin medir a máquina.
- El diseño nuevo del 01-12 queda guardado en `borradores/diseno-nuevo-01-12/` (no se publica).
- **Aprobado por el usuario el 02-12-2026: «Sí, así está bien».**
