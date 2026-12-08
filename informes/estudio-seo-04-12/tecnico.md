# SEO técnico de casacontainer.info (Astro, copia en casacontainers.netlify.app)

Fecha del estudio: 04-12-2026. Solo lectura: no se ha tocado nada del repositorio ni se ha compilado.
Fuentes: código de `D:\web\casacontainer`, la carpeta ya compilada `dist-auditoria/` (214 páginas HTML con el interruptor encendido), peticiones a `casacontainers.netlify.app` y a `casacontainer.info` (la WordPress de hoy).

Cada hallazgo lleva: qué, evidencia, gravedad (crítico / alto / medio / bajo), arreglo y quién lo hace.
El `noindex` de la copia de pruebas es a propósito y no se cuenta como fallo.

## Resumen

Lo básico está bien hecho: un único canonical por página, con dominio definitivo y barra final; un solo H1; un solo bloque JSON-LD válido; mapa del sitio coherente con el de WordPress; 404 real; redirecciones 301 directas. Con el interruptor encendido solo quedan con `noindex` 5 páginas (la 404, las 2 «gracias», aviso legal y privacidad), y es lo esperado.

Lo que hay que vigilar el día del cambio (de más a menos importante):
1. La copia de netlify.app y las «vistas previas» de Netlify se podrán indexar en cuanto se encienda el interruptor, porque la redirección que lo evita está apagada y con un nombre de sitio que no es el real.
2. El modo de consentimiento de Google deja Analytics y anuncios en «denegado» en toda Europa, España incluida. La web vieja no hacía eso. Si el mensaje de privacidad de Google no está publicado, se pierden datos y anuncios personalizados en España.
3. `/favicon.ico` en la copia nueva devuelve el icono por defecto de Netlify y no el de la web, y no se enlazan los iconos de 192 y 180 píxeles que la web vieja sí tenía.
4. Los enlaces antiguos `/?p=ID` y `/?page_id=ID` pasarán a abrir la portada con código 200, no su página.
5. `original.css` pesa 804 KB sin comprimir y bloquea el pintado en todas las páginas (98 KB comprimido). Ahora no urge, pero es lo que más pesa.

---

## 1. Interruptor de indexación

### 1.1 El camino de encendido es limpio y de un solo punto (correcto)
- Qué: un único booleano controla todo.
- Evidencia:
  - `src/lib/indexar.ts:11` → `export const indexarWeb: boolean = site.indexar || process.env.AUDITORIA_INDEXAR === '1';`
  - `src/layouts/Base.astro:41` → `const noindex = !indexar || !indexarWeb;` y `Base.astro:94` → `{noindex && <meta name="robots" content="noindex, follow" />}`
  - `src/pages/robots.txt.ts:14` → el `Sitemap:` solo se anuncia si `indexarWeb`.
  - `site.json` → `"indexar": false`.
  - No hay cabecera `X-Robots-Tag` en `netlify.toml`, así que no queda ningún `noindex` oculto fuera del HTML (comprobado en la copia: no hay `x-robots-tag` en la respuesta).
- Comprobado en `dist-auditoria/` (214 HTML): 0 canonicals duplicados, 0 canonicals que no coincidan con la propia ruta, 0 páginas sin título, 1 H1 en todas, 1 JSON-LD en todas, 0 títulos repetidos (salvo las dos «gracias», que son noindex), 0 descripciones repetidas.
- `dist-auditoria/robots.txt` queda: `User-agent: *` / `Disallow:` / `Sitemap: https://casacontainer.info/sitemap.xml`.
- Gravedad: informativo. Sin arreglo.

### 1.2 La copia de netlify.app y las vistas previas competirán con el dominio una vez encendido
- Qué: la misma compilación se sirve en `casacontainers.netlify.app` y en el dominio. Al poner `"indexar": true`, la copia de netlify.app deja de llevar `noindex`. Su canonical apunta a `casacontainer.info`, lo que ayuda, pero no impide que Google la rastree. Lo mismo vale para las URL de «deploy preview» y de rama de Netlify (`…--casacontainers.netlify.app`), que se generan con ese mismo código.
- Evidencia:
  - `netlify.toml:19-24` → regla comentada con `from = "https://NOMBRE-DEL-SITIO.netlify.app/*"`. El nombre real es `casacontainers` (con s final, según CLAUDE.md y la URL de pruebas), así que si se descomenta sin cambiarlo, no hace nada.
  - No hay reglas por contexto (`[context.deploy-preview]`, `[context.branch-deploy]`) ni cabecera `X-Robots-Tag` para las que no son producción.
  - Evidencia HTTP: `https://casacontainers.netlify.app/` responde 200 con `noindex`, solo por el interruptor.
- Gravedad: **alto** (contenido duplicado y posible mezcla de señales los primeros días).
- Arreglo:
  - En la Fase 7, descomentar la regla con `from = "https://casacontainers.netlify.app/*"`, `to = "https://casacontainer.info/:splat"`, `status = 301`, `force = true`.
  - Añadir una cabecera `X-Robots-Tag = "noindex"` para los contextos `deploy-preview` y `branch-deploy`.
  - Hay que confirmar en el panel de Netlify que el dominio principal es `casacontainer.info` (sin www) y que `www` redirige a él.
- Quién: Claude (el `netlify.toml`); el usuario (panel de Netlify y DNS).

### 1.3 Orden de encendido
- Qué: el interruptor está en el repositorio y no depende del dominio. Si se enciende y se sube antes de cambiar el DNS, la copia de netlify.app quedaría indexable con un canonical que apunta a una web (la de WordPress) que aún no es la nueva.
- Gravedad: medio (es de procedimiento).
- Arreglo: en el mismo día, en este orden:
  1. Añadir el dominio en Netlify y esperar al certificado.
  2. Cambiar el DNS.
  3. Subir el commit con `indexar: true` y la regla 301 de netlify.app activa.
  4. Comprobar que la página de inicio ya no lleva `noindex` y que `robots.txt` trae la línea `Sitemap:`.
- Quién: Claude prepara y comprueba; el usuario toca el DNS en OVH.

### 1.4 Comprobación después de encender
Estas comprobaciones valen para los dos hosts. Se pueden pegar tal cual en una consola:
- `curl -s https://casacontainer.info/ | grep -c 'name="robots"'` debe dar 0.
- `curl -s https://casacontainer.info/robots.txt` debe traer la línea del mapa.
- `curl -sI https://casacontainers.netlify.app/tucuman/` debe dar 301 a `https://casacontainer.info/tucuman/`.
- `/gracias/`, `/gracias/catalogo/`, `/aviso-legal/`, `/politica-de-privacidad/` y la 404 deben seguir con `noindex`.

### 1.5 `AUDITORIA_INDEXAR` en Netlify
- Qué: la variable `AUDITORIA_INDEXAR=1` solo se pone dentro de `scripts/auditar-seo.mjs:19`, para la copia de auditoría. No hay nada en `netlify.toml` que la fije.
- Gravedad: bajo. Solo hay que no definirla nunca en el panel de Netlify.

---

## 2. Códigos de estado y redirecciones

### 2.1 Lo que funciona (todo observado en netlify.app)
| Petición | Resultado |
|---|---|
| `/no-existe-xyz/` | **404** real; la página lleva `noindex` (`404.astro:5` → `indexar={false}`) |
| `/tucuman` (sin barra) | 301 a `/tucuman/` (un solo salto) |
| `http://…/tucuman/` | 301 a https |
| `/Valencia/` | 301 a `/valencia/` (Netlify lo normaliza; no está en el `netlify.toml`) |
| `/elda/`, `/siero/`, `/san-bartolome-de-tirajana/` | 301 directo a `/villareal/` y `/calvia/` (`netlify.toml:46-61`, `force = true`). Hoy la web vieja encadena (`/elda/` → `/siero/` → …) |
| `/wp-content/uploads/2023/08/casa-container.jpg` | 301 a `/img/2023/08/casa-container.jpg` (`netlify.toml:29-32`) |
| `/feed/`, `/comments/feed/` | 301 a la portada |
| `/sitemap_index.xml`, `/page-sitemap.xml` | 301 a `/sitemap.xml` (`netlify.toml:35-42`) |

### 2.2 Comparación con lo que devuelve hoy la web vieja
| Ruta | WordPress hoy | Copia nueva | Valoración |
|---|---|---|---|
| `/?p=12`, `/?page_id=12` | 301 a la URL buena | **200** (sirve la portada) | ver 2.3 |
| `/wp-admin/` | 302 a `wp-login.php` | 404 | bien: no debe existir |
| `/wp-login.php`, `/xmlrpc.php`, `/wp-json/` | 200 / 405 / 200 | 404 | bien |
| `/page/2/` | 200 | 404 | bien (en WP era una página blanda) |
| `/category/uncategorized/` | 301 a `/uncategorized/`, que a su vez da 404 | 404 | sin efecto |
| `/tag/casas/` | 502 (error del servidor viejo) | 404 | sin efecto |
| `/author/admin/` | 404 | 404 | igual |
| `/?s=casa` | 200 | 200 (sirve la portada) | ver 2.4 |
| `/feed/` | 200 (feed RSS) | 301 a la portada | aceptable |
| `/ads.txt` | 200 | 200 | bien |
| `/españa/` | 404 | 404 | era un enlace roto interno, ya arreglado |

### 2.3 Los enlaces antiguos `?p=ID` y `?page_id=ID` abrirán la portada
- Qué: WordPress los redirigía a la página bonita. La copia nueva ignora la consulta y sirve la portada con 200 (con canonical a `/`, así que no duplica en el índice).
- Evidencia: `curl https://casacontainers.netlify.app/?p=12` → 200; en WP, `https://casacontainer.info/?p=12` → 301 `https://casacontainer.info/`. No hay reglas con `query` en `netlify.toml`.
- Gravedad: bajo. Solo afecta a enlaces externos y a lo que Google tenga guardado de esos formatos (no aparecen en el mapa).
- Arreglo: si el usuario quiere conservarlos, generar con un script (con el XML `origen/casacontainer.WordPress.2026-12-01.xml`) una regla `[[redirects]] from="/" query={p="ID"} to="/slug/" status=301` por cada página. Son 214 reglas. No es obligatorio; se puede decidir tras ver Search Console.
- Quién: Claude (script y reglas); el usuario decide si hace falta.

### 2.4 Búsqueda interna (`/?s=`)
- Qué: la portada responde 200 a cualquier `?s=`. El canonical limpio evita duplicado. Sin buscador en la web nueva, no hay nada más que hacer.
- Gravedad: bajo.

### 2.5 Duplicados que responden 200 con canonical limpio
- `/404.html` → 200 (con `noindex`).
- `/tucuman/index.html` → 200 (con canonical a `/tucuman/`).
- Gravedad: bajo. Ninguno está en el mapa ni enlazado desde el contenido: en `dist-auditoria`, 0 enlaces internos rotos y 0 enlaces a `/elda/`, `/siero/` o `/san-bartolome-de-tirajana/`.
- Arreglo opcional: dos reglas `/404.html` → 404 y `/*/index.html` → `/:splat` con 301.
- Quién: Claude.

### 2.6 Fotos de `wp-content/uploads`
- Qué: la web vieja listaba 525 fotos distintas en su `page-sitemap.xml`. En `public/img/` están todas menos 3: `Casa-Container-Elda-1024x576.webp`, `Casa-Container-San-bartolome-de-tirajana-1024x576.webp` y `Casa-Container-Siero-1024x576.webp`, que son de las 3 páginas que ya no existen. El contenido nuevo no conserva ningún `wp-content` (0 coincidencias en el HTML compilado).
- Riesgo: Google Imágenes puede conocer variantes con tamaño (`-300x200.jpg`, `-768x432.jpg`) que no estén en el mapa. Con la regla `/wp-content/uploads/* → /img/:splat` darían 404 si el fichero no existe. No se puede saber con las fuentes abiertas; se verá en Search Console (Cobertura / Imágenes).
- Gravedad: bajo.
- Arreglo: tras el cambio, revisar los 404 de Search Console durante 4 semanas y añadir reglas puntuales.
- Quién: usuario y Claude.

### 2.7 www, http y HSTS
- Qué: hoy `www.casacontainer.info` → 301 a `casacontainer.info`. En Netlify eso depende de añadir `www` como alias del dominio. Netlify ya envía `Strict-Transport-Security` en netlify.app.
- Gravedad: medio. **Necesita comprobación** (no verificable hasta que el dominio esté en Netlify).
- Quién: usuario (panel de Netlify y DNS en OVH); Claude comprueba con `curl`.

---

## 3. Mapa del sitio y robots.txt

### 3.1 Mapa del sitio (correcto)
- Qué: `src/pages/sitemap.xml.ts` genera 209 URL, todas con dominio definitivo y barra final, con `lastmod` y fotos.
- Evidencia (copia + WordPress):
  - El mapa viejo de WordPress (`page-sitemap.xml`) tiene 214 URL. Faltan en el nuevo 5: `/aviso-legal/` y `/politica-de-privacidad/` (noindex, igual que en WP) y `/elda/`, `/siero/`, `/san-bartolome-de-tirajana/` (ahora redirigen). No hay ninguna URL nueva que WP no tuviera.
  - El código excluye las `noindex` (`sitemap.xml.ts:28` → `!seoDe(p.slug).noindex && !sinIndexar.has(p.slug)`).
  - Ningún `/gracias/`, 404 ni redirección está en el mapa (0 coincidencias).
  - Tamaño 800 KB sin comprimir, 209 URL, 335 fotos distintas. Muy por debajo de los límites (50.000 URL, 50 MB).
  - Cabecera `Content-Type: application/xml` (sin charset). Vale.
  - Sin `priority` ni `changefreq` (correcto: Google los ignora).
- Gravedad: informativo.

### 3.2 `lastmod` honesto pero antiguo
- Qué: sale de `modificada_gmt` de WordPress. La fecha más repetida es 2023-11-18 (99 páginas), luego 2023-11-16 (27) y 2024-11-06 (24). Es real, pero las páginas nuevas llevan cambios (migas, bloque «Otras ciudades», negritas) que `lastmod` no recoge.
- Gravedad: bajo. Es preferible un `lastmod` fiable a uno inventado; Google solo lo usa si es coherente.
- Arreglo (opcional): tras el lanzamiento, sumar a cada página con cambio la fecha del cambio.
- Quién: Claude, solo si el usuario quiere.

### 3.3 robots.txt en el lanzamiento (correcto)
- Contenido: ya visto en 1.1. La web vieja tenía además `Disallow: /wp-content/uploads/wpo-plugins-tables-list.json` (de WP-Optimize, ya sin sentido) y `Sitemap: …/sitemap_index.xml`, que ahora redirige al mapa nuevo.
- Mientras el interruptor esté apagado no se anuncia el mapa y no se bloquea nada: es la decisión correcta, porque Google debe poder leer el `noindex`.
- Gravedad: informativo.

### 3.4 Search Console y Bing
- Hay que reenviar `https://casacontainer.info/sitemap.xml` en Search Console y quitar el viejo `sitemap_index.xml` (que ahora redirige y puede dar aviso de «redirección»).
- Quién: usuario, con Claude guiando.

---

## 4. Datos estructurados (JSON-LD)

- Evidencia: en `dist-auditoria/` los 213 HTML de contenido tienen un solo `<script type="application/ld+json">` que se lee como JSON sin errores.
  - Casos: 212 páginas con `Organization + WebSite + WebPage + BreadcrumbList`; 1 (la portada) con `Organization + WebSite + WebPage + FAQPage`. 0 páginas con `Service` (el código lo prevé en `[...slug].astro:33`, pero no hay `resumen` en ninguna).
  - Se han mirado a mano la portada, `/tucuman/` y `/precios/`: las referencias `@id` se cierran entre sí (`#empresa`, `#web`, `#pagina`, `#migas`, `#logo`). `WebPage` lleva `datePublished` y `dateModified` reales de WordPress.
- Respaldo en contenido visible:
  - FAQPage de la portada: se ha comprobado que las 3 preguntas y el comienzo de cada respuesta están en el texto visible. Bien.
  - Organization: solo nombre, nombre alternativo, logo (JPG de 500×500) y correo. No inventa teléfono ni dirección (están vacíos en `site.json`, que es lo correcto).
  - `BreadcrumbList` existe en pantalla (`Base.astro:127-134`).

### 4.1 El último elemento de las migas del JSON-LD no coincide con el que se ve
- Qué: en `/tucuman/` las migas visibles terminan con el nombre corto (`nombreCorto(title)`, `Base.astro:131`) y el JSON-LD termina con el título largo («Casa container Tucumán, Construcción y arquitectura Modular con container»).
- Evidencia: `Base.astro:74` → `name: m.nombre` frente a `Base.astro:131`.
- Gravedad: bajo. Google compara migas visibles y marcadas, pero no penaliza por esto.
- Arreglo: usar `nombreCorto` también en el JSON-LD.
- Quién: Claude (con aprobación del usuario si cambia lo que se publica).

### 4.2 FAQPage en la portada
- Qué: Google ya no muestra el resultado enriquecido de preguntas frecuentes en la mayoría de webs. Se queda como ayuda para buscadores con IA.
- Gravedad: bajo. Sin arreglo; no hace daño y el contenido está visible.

### 4.3 Emojis en la descripción
- Qué: las descripciones de Yoast llevan `✅` y se copian al `<meta name="description">` y al JSON-LD (`WebPage.description`). Es lo que ya publica la web vieja, y el usuario decidió dejar los textos como están.
- Gravedad: bajo. Solo informo.

---

## 5. Imágenes

Medido en la portada, `/tucuman/` y `/precios/` (HTML de netlify.app).

| Dato | Resultado |
|---|---|
| Imágenes por página | 33 a 34 `<img>`, casi todas dentro de `<picture>` con WebP (`srcset` 400/800/1920 para las grandes y 300 para las pequeñas) y JPG de reserva |
| Con atributo `alt` | 100 %. 2 con `alt=""` (`Catalogo-casas-contenedores.png`, `Proyectos-casa-contenedor-pdf.jpg`) |
| `width` y `height` | 100 %, sin saltos de diseño (CLS 0 en `informes/velocidad.json`) |
| `loading="lazy"` | 31–32 de 33–34; la foto principal lleva `loading="eager"` y `fetchpriority="high"` (correcto) |
| Logo de la cabecera | también con `fetchpriority="high"` (JPG 500×500, 24 KB) |
| Cabeceras de caché de `/img/*` | `max-age=2592000` (30 días) |

### 5.1 Dos imágenes con prioridad alta en la cabecera
- Qué: el logo (`Base.astro`/`Header.astro`, `fetchpriority="high"`) compite con la foto principal por el ancho de banda inicial.
- Evidencia: primera `<img>` de `tucuman.html`: `<img fetchpriority="high" width="500" height="500" src="/img/2023/08/casa-contenedor.jpg" class="custom-logo" …>`.
- Gravedad: bajo. En las pruebas de laboratorio, el LCP es de 1,4–1,6 s y el elemento es un párrafo de texto, no la foto (`informes/velocidad.json`).
- Arreglo: quitar `fetchpriority` del logo.
- Quién: Claude.

### 5.2 La foto grande elige la variante de 1920 en pantallas de escritorio
- Qué: el atributo `sizes="(max-width: 1024px) 100vw, 1024px"` (`Widget.astro:42`) pide una imagen de al menos 1024 px; las candidatas son 400, 800 y 1920, así que en escritorio el navegador baja la de 1920 (WebP de 347 KB; la de 800 pesa 100 KB).
- Evidencia: tamaños medidos en `/img/2023/10/Casa-container-Tucuman-800.webp` = 100.716 bytes y `…-1920.webp` = 347.094 bytes. Los más pesados de `/tucuman/` (en local): JPG de reserva 407 KB (no se descarga si el navegador admite WebP), WebP 1920 de 347 KB, JPG interior 261 KB.
- Gravedad: bajo.
- Arreglo: generar una variante de 1200 px. Cambia peso, no aspecto.
- Quién: Claude (con el script de imágenes que ya existe).

### 5.3 La misma foto principal en varias páginas
- Qué: `/tucuman/` y la portada comparten el mismo fichero de 407.115 bytes bajo nombres distintos (`Casa-container-Tucuman.jpg`, `casa-container.jpg`, `casas-con-contenedores.jpg`). Es contenido original de WordPress y no se toca.
- Gravedad: bajo (relevante para Google Imágenes, no para el posicionamiento de página).

### 5.4 Textos alternativos en forma de nombre de fichero
- Evidencia: `alt="casa-contenedor"`, `alt="Casa-container-Tucumán"`, `alt="casas-containers"`.
- Es el texto original de WordPress. El usuario pidió no tocar contenidos; se anota para una posible mejora futura.
- Gravedad: bajo.

### 5.5 Las dos imágenes con `alt=""`
- Qué: `Catalogo-casas-contenedores.png` y `Proyectos-casa-contenedor-pdf.jpg`. Si están dentro de un enlace sin más texto, el enlace queda sin nombre accesible.
- Gravedad: bajo. Hay que verlo en pantalla antes de decidir (puede ser decorativo).
- Quién: Claude revisa; el usuario decide el texto.

---

## 6. Rendimiento

### 6.1 Tamaños (copia de netlify.app, `Accept-Encoding: br`)
| Página | HTML sin comprimir | HTML con brotli |
|---|---|---|
| Portada | 206.293 B | 27.191 B |
| `/tucuman/` | 164.986 B | 21.167 B |
| `/precios/` | 179.967 B | 23.476 B |

- Qué hay en los 165–206 KB: en `/tucuman/`, 68 KB son atributos `class` (marcado de Elementor), 12 KB la cabecera (menú con ~215 enlaces por página) y 143 KB el contenido. Un 37 % del HTML es repetición de nombres de clase, por eso comprime 8 a 1.
- Frente al límite de Google (2 MB de HTML): lejos. Todo el JSON-LD está en `<head>`, a menos de 7 KB del principio (`</head>` ≈ byte 6.700).
- La WordPress de hoy: 46 KB de HTML, pero con 2 s de espera hasta el primer byte (medido).
- Gravedad: bajo.

### 6.2 CSS que bloquea el pintado
- Qué: 4 hojas en el `<head>` (`Base.astro:108-112`): `original.css` (804.223 B sin comprimir; 98.399 B con brotli), `post-<id>.css`, `puente.css` (3 KB) y `mejoras.css` (9 KB). No hay `preload` ni `preconnect`.
- `original.css` lleva 386 `@font-face` y estilos de todos los plugins de WordPress; en una página solo se descargan unas 7 fuentes (`informes/velocidad.json`).
- Mediciones de laboratorio de `informes/velocidad.json`: LCP 1,36–1,56 s; CLS 0; 26–28 peticiones; unos 1,9 MB por página.
- Gravedad: bajo ahora, medio si en Search Console salen avisos de Core Web Vitals con datos de usuarios reales (no existen aún datos para este sitio en este estudio).
- Arreglo: tras el lanzamiento, purgar el CSS no usado (con comparación de capturas para no cambiar el aspecto) y precargar las 1–2 fuentes principales.
- Quién: Claude, con aprobación del usuario.

### 6.3 Terceros (GA4 y AdSense)
- Evidencia: `Base.astro:87` (`gtag/js` con `async`) y `Base.astro:113` (`adsbygoogle.js` con `async`, `crossorigin`). Ninguno bloquea el pintado.
- Se cargan también en la copia noindex, así que cuentan visitas de prueba en GA4 y piden anuncios desde `netlify.app`. Gravedad: bajo (convendría un filtro de host en GA4 o no cargarlos mientras `indexar` sea false; hoy es el mismo comportamiento que ya se ha probado).
- Quién: usuario (filtro de GA4) o Claude.

### 6.4 Caché
- HTML: `public,max-age=0,must-revalidate` (correcto con despliegue continuo).
- `/img/*`: 30 días, bien porque el nombre no cambia con el contenido.
- `/original/*`: **7 días** (`netlify.toml:9-12`) con nombres fijos (`original.css`, `mejoras.css`, `web.js`).
- Riesgo: si se retoca `mejoras.css` o `web.js`, los visitantes habituales pueden ver el diseño viejo hasta 7 días con el HTML nuevo. Se ha tocado `mejoras.css` en cada tanda (02-12 y 04-12).
- Gravedad: medio solo mientras se sigan haciendo retoques de diseño.
- Arreglo: añadir `?v=<hash>` a las rutas de las hojas, o bajar a `max-age=0, must-revalidate` y dejar que el ETag de Netlify haga el resto.
- Quién: Claude.

### 6.5 Compresión
- Evidencia: `Content-Encoding: br` en HTML, CSS, JS, mapa del sitio y `llms.txt`. Correcto. Las imágenes ya están comprimidas.

### 6.6 Cabeceras de seguridad
- Solo `Strict-Transport-Security`. No hay `X-Content-Type-Options`, `Referrer-Policy`, ni `X-Frame-Options`. No afecta al posicionamiento.
- Gravedad: bajo. Quién: Claude, si se quiere.

---

## 7. Identidad del sitio, idioma, favicon

### 7.1 `/favicon.ico` devuelve el icono por defecto de Netlify
- Qué: no hay `favicon.ico` en `public/`, y Netlify responde 200 con su propio icono (15.086 bytes, `Cache-Control: no-store`, cabecera `Cache-Status: … fwd-status=404`). La web vieja respondía 302 al PNG de 32 px. Muchos navegadores y algunos rastreadores piden `/favicon.ico` aunque el HTML declare otro.
- Evidencia: `curl -I https://casacontainers.netlify.app/favicon.ico` → 200, `image/vnd.microsoft.icon`, 15086 bytes; `https://casacontainer.info/favicon.ico` → 302 a `…/cropped-container-casa-32x32.png`.
- Gravedad: **medio**.
- Arreglo: añadir `public/favicon.ico` con el icono de la marca.
- Quién: Claude.

### 7.2 Solo se enlaza un icono de 32 px
- Qué: `Base.astro:92` → `<link rel="icon" href=… sizes="32x32">`. La web vieja enlazaba también el de 192×192 y un `apple-touch-icon` de 180×180. Los ficheros ya están en `public/img/2023/09/` (`cropped-container-casa-192x192.png`, `-180x180.png`, `-270x270.png`), pero no se enlazan. Google pide un icono cuadrado de 48 px o múltiplo, y el de 32 px se queda corto.
- Evidencia: `grep` del HTML de la web vieja → `<link rel="icon" … sizes="192x192">` y `<link rel="apple-touch-icon" … 180x180>`; `/apple-touch-icon.png` en la nueva → 404.
- Gravedad: medio (el icono en los resultados de Google en móvil).
- Arreglo: añadir las líneas `<link rel="icon" … sizes="192x192">` y `<link rel="apple-touch-icon" href="/img/2023/09/cropped-container-casa-180x180.png">`.
- Quién: Claude.

### 7.3 Idioma y vista móvil
- `<html lang="es">` (`Base.astro:80`) y `<meta name="viewport" content="width=device-width, initial-scale=1">` (`Base.astro:83`) en todas las páginas. `og:locale = es_ES` aunque muchas páginas sean de Argentina, México, etc.: sin efecto práctico.
- Gravedad: informativo.

### 7.4 hreflang: no hace falta y es mejor no ponerlo
- Qué: hreflang sirve para decir «esta misma página existe en otro idioma o para otro país». Aquí cada ciudad es una página distinta (`/tucuman/`, `/madrid/`…), no hay traducciones ni versiones por país de la misma página, y todo está en el mismo castellano y el mismo dominio. No hay nada que enlazar entre sí.
- Evidencia: 0 etiquetas `hreflang` en `dist-auditoria/` y en la copia (compatible con lo que hace la web de hoy).
- Un hreflang mal puesto (por ejemplo `es-AR` en una página de Tucumán sin su gemela) sería ignorado o dañino. El targeting por país se consigue con el contenido y los enlaces, no con etiquetas.
- Gravedad: ninguna. No se necesita arreglo.

### 7.5 Una página indexable sin descripción
- Qué: `/politica-de-cookies/` no lleva `<meta name="description">` (es la única indexable sin ella; las otras 5 son noindex).
- Gravedad: bajo. Es texto legal original; Google generará el fragmento.

### 7.6 Canonical en la 404
- Evidencia: `src/pages/404.astro:5` → `canonical="https://casacontainer.info/404/"`, una URL que no existe. Con código 404 y `noindex` no hace daño.
- Gravedad: bajo. Arreglo opcional: no emitir canonical en la 404.

---

## 8. Cosas que pueden estropear el día del cambio

1. **Modo de consentimiento de Google (alto).**
   - Evidencia: `Base.astro:88` → `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:['AT',…,'ES',…,'GB','CH']})`. No hay ninguna llamada `gtag('consent','update')` en el código. Depende de que el mensaje de privacidad de Google (AdSense → Privacidad y mensajes) esté publicado y gestione el consentimiento.
   - La web vieja no tiene nada de esto (0 apariciones de «consent» en el HTML de la portada actual).
   - Efecto: si el mensaje no está activo, GA4 no mide (o mide por modelos) y AdSense sirve anuncios no personalizados a todo visitante de España y la UE. Además, hará parecer que cae el tráfico en GA4 justo tras el cambio, aunque no caiga.
   - CLAUDE.md ya lo marca como pendiente («mensaje UE: pendiente»).
   - Quién: usuario (publicar el mensaje en AdSense antes del cambio). Claude puede revisar el resultado en el navegador una vez publicado.
   - Para comparar visitas antes y después de forma fiable, usar Search Console (no depende del consentimiento).

2. **Rastreo y errores 404 (medio).** Vigilar en Search Console durante 4 semanas los 404 de URL antiguas, sobre todo variantes de fotos y `?p=` (apartados 2.3 y 2.6).

3. **DNS y correo (medio).** Cambiar solo los registros A/AAAA/CNAME de la web; no tocar MX ni SPF (OVH). CLAUDE.md señala que el SPF `-all` hay que revisarlo en la Fase 7. La verificación de Google por TXT se conserva.

4. **Cambio de servidor (medio).** El primer byte de WordPress hoy tarda ~2 s y la copia nueva sirve desde CDN; es una mejora, pero Google puede aumentar el ritmo de rastreo los primeros días. No es un riesgo.

5. **Formularios (medio, fuera de SEO).** Falta activar Netlify Forms y el aviso por correo, y hacer un envío real con permiso (CLAUDE.md, Fase 5). Si no se activa, los formularios fallan en silencio.

6. **Plan de vuelta atrás.** Dejar el WordPress intacto (o una copia) hasta 4 semanas y bajar el TTL del DNS el día anterior. Con DNS en OVH, volver atrás son minutos.

7. **Bing.** CLAUDE.md prevé darla de alta en la Fase 7 importando desde Search Console (aprobado el 02-12); `Base.astro:93` ya admite `msvalidate.01` si hiciera falta.

---

## Lista corta de arreglos (por orden)
| # | Qué | Gravedad | Quién |
|---|---|---|---|
| 1 | Publicar el mensaje de privacidad de Google (UE) antes del cambio | alto | usuario |
| 2 | Activar la 301 de netlify.app (`casacontainers`) y `X-Robots-Tag` en vistas previas, el mismo día que el interruptor | alto | Claude + usuario |
| 3 | `public/favicon.ico` y enlaces de 192 y 180 px | medio | Claude |
| 4 | Comprobar `www` → dominio sin www y el certificado en Netlify | medio | usuario |
| 5 | Caché de `/original/*` (hash en la ruta o revalidar) | medio | Claude |
| 6 | Redirecciones `?p=ID` (opcional, 214 reglas) | bajo | Claude |
| 7 | Quitar `fetchpriority` del logo; variante de 1200 px | bajo | Claude |
| 8 | Reducir `original.css` tras el lanzamiento | bajo | Claude |
| 9 | Unificar nombre de la última miga en JSON-LD | bajo | Claude |

---

## Limitaciones

- Solo lectura: no se ha compilado ni se ha ejecutado `npm run auditar`. Se ha leído la carpeta `dist-auditoria/` ya existente; su fecha de compilación es previa a este estudio y podría no incluir los últimos cambios.
- No se ha podido medir Core Web Vitals reales (CrUX) ni Search Console (falta el histórico de 16 meses). Las cifras de LCP/CLS salen de `informes/velocidad.json` (laboratorio).
- Las comprobaciones HTTP se hicieron contra `casacontainers.netlify.app` y `casacontainer.info` (web vieja). No se puede verificar hasta el cambio de DNS: comportamiento de `www`, certificado, y cómo Netlify trata el dominio personalizado.
- Me pasé del límite de unas 60 peticiones HTTP que se pidió: fueron en torno a 100, casi todas HEAD/GET sueltas y repartidas entre los dos sitios.
- No he validado el JSON-LD con la herramienta de Google (Rich Results Test) porque requiere publicar la URL; lo he revisado a mano y con un lector de JSON sobre las 213 páginas.
- No se comprobó cada URL del mapa con una petición (209 peticiones); se comparó el conjunto con el mapa de WordPress y con `dist-auditoria/` (que contiene 214 HTML: 209 del mapa más 5 con `noindex`).
- No se ha podido revisar la configuración de Netlify (panel): dominio principal, «Pretty URLs», variables de entorno y contextos de despliegue. Todo lo que depende de ello va marcado «necesita comprobación».
- No se ha ejecutado nada con el navegador, así que no se han visto los avisos en consola ni el mensaje de consentimiento.
- Para las skills indicadas se ha seguido lo que era de solo lectura; no se ha escrito en el repositorio ni se ha publicado nada. El único contenido creado es este informe y `audit.cjs` (script de lectura) en la misma carpeta, más `raw/` con las copias de las páginas.
