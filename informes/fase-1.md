# Fase 1 — Bajar todo (1 de diciembre de 2026)

Estado: local, sin commit.

| Qué | Inventario | Bajado | Faltas |
|---|---|---|---|
| Páginas del XML | 214 | 214 en src/content/pages | 0 |
| HTML de referencia | 214 | 214 en referencia/ | 0 (Elda, Siero y San Bartolomé guardan la página a la que redirigen) |
| Fotos | 340 usadas | 573 en public/img (107 MB; incluye tamaños reducidos que enseña la web) | 0 |
| Estilos | — | 247 hojas, 73 recursos | 7 que no existen en la web (404): legales sin Elementor (4575-4577), las 3 páginas que redirigen (6808-6810) y post-7 |
| Menús | 19 | 18 + pie (el «undefined» del XML es un borrador) | 0; ninguna página con menú distinto a su grupo |
| SEO | 214 | 214 en src/data/seo.json | Legales sin descripción (igual que ahora); aviso legal y privacidad con noindex en la web viva |

- Arreglos aprobados aplicados: 0 enlaces a /españa/ ni a /Valencia/ en el contenido.
- Guardados en origen/vivo/: robots.txt, ads.txt, sitemap_index.xml, page-sitemap.xml (214 URL).
- Search Console descomprimido en origen/sc/.
- Scripts del kit adaptados: nombre del sitio («Casa container») y página de muestra (tucuman).
- Pendiente para la Fase 2: npm bloqueó el script de instalación de sharp (fotos); hay que permitirlo con `npm approve-scripts sharp`.
