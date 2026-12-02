# Fase 4 — SEO y datos (1 de diciembre de 2026)

Estado: **local, sin commit, sin publicar.** `npm run todo` a 0 (ahora con 8 pasos: el último es la auditoría SEO). `npm run todo:visual`: ver «Comprobaciones». Interruptor de Google (`indexar` en `src/data/site.json`): **apagado**.

Ningún texto de las páginas ha cambiado. Títulos y descripciones de Google: los de ahora (Yoast).

## Qué se ha hecho
| Punto de la fase | Cómo queda |
|---|---|
| Datos estructurados | En todas: Organization, WebSite, WebPage y migas (BreadcrumbList). Con los mismos datos que publicaba Yoast en la portada viva: nombre «Casa container», nombres alternativos, descripción de la web «Casas contenedores», logo y correo (`site.json → yoast`). WebPage con su foto principal y las fechas de WordPress. FAQPage solo en la portada (las 3 preguntas del desplegable salen en 211 páginas: marcarlas en todas sería contenido repetido para Google). Article: ninguna página es un artículo. |
| Canónicas | Las 211 páginas, a su propia dirección con barra final. |
| `og:image` | En todas (las 208 de contenido con la foto que ya tenían en Yoast, copiada en /img/; las 3 legales, que no tenían, con el logo). Con medidas y tipo, como Yoast. Los textos para compartir que Yoast guardaba con «&nbsp;» o «[&hellip;]» salen ya limpios. |
| llms.txt | Las 208 páginas de contenido, cada una con su descripción de Google; legales y mapa al final. |
| Mapa del sitio | 209 direcciones, todas con fecha de última modificación y 208 con sus fotos (la de cookies no tiene fotos). |
| Bing | La web vieja no tenía verificación de Bing: nada que copiar. |
| Legales | Las de la web viva, tal cual. Aviso legal y privacidad siguen con `noindex` (como ahora); **política de cookies se sigue indexando y va en el mapa, como ahora** (la web nueva la quitaba del mapa por error; corregido). Consentimiento de Google para Europa preparado (Analytics y anuncios esperan al «Acepto» en Europa). |
| Títulos de páginas con visitas | No se cambian (decisión del usuario: los de ahora). |

## Auditoría (el «listo» de la fase)
`npm run auditar` (también dentro de `npm run todo`): compila una copia aparte en `dist-auditoria/` con el interruptor encendido (sin tocar `site.json` y sin subir nada) y la revisa como Google. Detalle en `informes/auditoria-seo.json`.

| | Resultado |
|---|---|
| Páginas sin título, canónica, `og:image` o con más de un H1 | 0 |
| Páginas sin descripción | 0 fallos. 3 huecos de la web de ahora: las 3 legales no tienen descripción en Yoast y no se inventa (2 llevan `noindex`) |
| `noindex` donde no toca / falta donde toca | 0 / 0 |
| Datos estructurados rotos o incompletos | 0 |
| Páginas indexables sin enlaces que lleguen | 0. En la web de ahora había 25 ciudades de España sin ningún enlace (solo en el mapa). **El 02-12-2026 aprobaste añadirlas** y ya están al final del desplegable «Provincias» del menú de España, con su título de WordPress (`cambios-aprobados.json → menu_anadidos`) |
| robots.txt con el mapa (con el interruptor encendido) | Sí. En la copia real (`dist/`), sin mapa y todo con `noindex` hasta la Fase 7 |

## Restos de la otra web
Limpiados en los ficheros de SEO (`src/lib/seo.ts`, `faq.ts`, `indexar.ts`, `sitemap.xml.ts`, `llms.txt.ts`, `[...slug].astro`, `Base.astro`, `scripts/comparar-seo.mjs`). Quedan, **sin efecto en la web** (no cambian nada porque sus listas están vacías): `src/lib/paises.mjs`, el ajuste de menú de `src/components/Header.astro` y `src/components/Relacionadas.astro` (no se usa). Se pueden quitar cuando se toque el diseño.

## Ficheros cambiados
`src/data/site.json` (bloque `yoast`), `src/data/fallos-original.json` (`paginas_sin_enlaces`), `src/lib/indexar.ts`, `seo.ts`, `faq.ts`, `src/layouts/Base.astro`, `src/pages/[...slug].astro`, `sitemap.xml.ts`, `robots.txt.ts`, `llms.txt.ts`, `scripts/validar.mjs`, `comparar-seo.mjs`, `todo.mjs`, nuevo `scripts/auditar-seo.mjs`, `package.json` (`npm run auditar`), `.gitignore` (`/dist-auditoria/`).

## Comprobaciones
| | Resultado |
|---|---|
| npm run todo | 0 (validador 0 fallos y 1 aviso ya conocido: el `[wpdreams_ajaxsearchlite]` de Empresas; encabezados, contenido, SEO, maquetación y auditoría a 0) |
| npm run todo:visual | 0 (0 errores 404, 0 de contraste, 0 desbordes; 14 textos sobre foto, de los ya revisados en la Fase 3) |

Repetido el 02-12-2026 tras añadir las 25 ciudades al menú: todo y todo:visual a 0.

No comprobado: cómo lo ve Google de verdad (la web no está publicada). Se hará en la Fase 7 con `comprobar-lanzamiento.mjs`.

## Dudas para el usuario
1. ~~**25 ciudades de España sin ningún enlace**~~ **Resuelto el 02-12-2026: añadidas al menú de España.** (Adeje, Alcoy, Aranjuez, Calviá, Villarreal, Mérida…): en la web de ahora tampoco las enlaza nadie, solo están en el mapa. Google las encuentra peor y casi no tienen clics. *Recomendación:* añadirlas al final del desplegable «Provincias» del menú de España, con el nombre que ya tienen. No cambia ningún texto.
2. **Mensaje de privacidad de Google para Europa** (AdSense → Privacidad y mensajes): ¿está activo? La web nueva espera al «Acepto» del lector en Europa antes de usar cookies de Analytics y anuncios. Si no está activo, en España no se contarían visitas completas y los anuncios serían limitados. *Recomendación:* activarlo antes del lanzamiento (es gratis y lo pide la ley).
3. **Aviso legal**: enseña tu nombre, NIF, dirección y un correo personal, y también salen al compartir el enlace (igual que ahora). ¿Siguen siendo los correctos? *Recomendación:* si lo son, dejarlo así (la ley pide identificar al titular).
4. ~~**«casas con contendores»**~~ **Resuelto el 02-12-2026: corregido a «contenedores» (cambios-aprobados.json → errata_datos_google). npm run todo a 0.**: así está escrito el nombre alternativo que Yoast le daba a Google (no se ve en la web). *Recomendación:* corregirlo a «contenedores».

Estado final: **local, sin commit, sin publicar.**
