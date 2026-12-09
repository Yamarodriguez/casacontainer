# Fase 6 — Velocidad (8 de diciembre de 2026)

Estado: **local, sin commit.** `npm run todo` y `npm run todo:visual` a 0.

## Objetivo
En móvil, LCP (cuándo se ve lo principal) de menos de 2,5 s y CLS (si la página «salta») de menos de 0,1, en 5 páginas.

## Medición (móvil con 4G: CPU 4 veces más lenta, ~9 Mbit/s, 150 ms de latencia)
| Página | Antes (Netlify, 08-12) | Después (local, 08-12) |
|---|---|---|
| / | LCP 1,5 s · CLS 0,033 | LCP 1,6 s · CLS 0 · 1.164 KB |
| /tucuman/ | LCP 1,7 s · CLS 0,001 | LCP 1,4 s · CLS 0 · 1.158 KB |
| /madrid/ | LCP 2,0 s · CLS 0 | LCP 1,4 s · CLS 0 · 1.163 KB |
| /presupuesto-casa-contenedor/ | LCP 1,8 s · CLS 0 | LCP 1,4 s · CLS 0 · 1.110 KB |
| /precios/ | LCP 1,6 s · CLS 0 | LCP 1,4 s · CLS 0 · 1.170 KB |

Las 5 cumplen. Peso por página en móvil: de ~1.910 KB a ~1.160 KB (−750 KB) en la misma medición local.
Ojo: en local los estilos no van comprimidos; en Netlify sí (original.css: 786 KB → ~98 KB).

## Qué estaba ya bien (fases anteriores)
- Fotos del contenido en webp con `<picture>` (400/800 px y original), medidas en todas, la primera con prioridad.
- Tipografías servidas desde la propia web. Vídeos de YouTube y mapas, con carga diferida.

## Qué se ha cambiado (sin cambiar cómo se ve)
- **Fotos de fondo** (4 fotos usadas en ~600 bloques): en ordenador, su webp grande cuando pesa menos que el JPG; en móvil, la webp de 800 px. Lo hace `scripts/estilos-originales.mjs` (`fondosLigeros`) al generar `public/original/`.
- **Paisaje de fondo de la página** (390 KB): solo se ve a los lados a partir de 960 px de ancho; en pantallas menores ya no se descarga.
- Comprobado en el navegador: en móvil no se descarga ningún JPG salvo el logo (24 KB).

## Lo que queda y no es nuestro
- AdSense (~290 KB) y Google Analytics (~180 KB): necesarios, de Google.
- Iconos de Font Awesome del tema (~155 KB): los usa el menú del original; quitarlos cambiaría el aspecto.
