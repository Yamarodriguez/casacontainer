# Inventario de casacontainer.info (Fase 0, 1 de diciembre de 2026)

Solo lectura: no se ha tocado la web ni WordPress. Estado: local.

## Entorno
- Node 24.18 (el kit está probado con 22; se comprueba en la Fase 1), git 2.54, Chrome instalado.
- **gh (GitHub) no está instalado.** Hace falta para crear y subir el repositorio.
- La web responde bien desde aquí (200; www y http redirigen a https://casacontainer.info/).

## Origen
- XML bueno: `origen/casacontainer.WordPress.2026-12-01.xml` (exportación completa). Los otros 5 XML son trozos del mismo contenido.
- Tema OceanWP + **Elementor** (con Essential Addons). Plugins vistos: Yoast SEO, Contact Form 7, Easy Table of Contents, Ajax Search Lite, Content Views, WP-Optimize, Adapta RGPD (legales), Ocean Extra.
- **214 páginas** (211 con Elementor + 3 legales). No hay entradas de blog. 340 fotos usadas.
- Borradores sin publicar: «Casas contenedores Mérida» (no se migra).
- Bloques: 10.626 títulos, 7.414 textos, 6.759 imágenes, 3.416 botones, 211 acordeones de preguntas, 163 mapas, 60 vídeos de YouTube, 5 galerías, 1 bloque de pestañas en la portada.
- 19 menús: uno general, uno por país (17 países) y otro de provincias de España.

## Formularios (Contact Form 7)
| Formulario | Página | Campos | Avisa a |
|---|---|---|---|
| Presupuestos | /presupuesto-casa-contenedor/ | nombre, teléfono, email, provincia/localidad, consulta, aceptación de privacidad | casacontainer@casacontainer.info |
| Catálogo (botón «DESCARGAR») | /catalogo/ | los mismos | casacontainer@casacontainer.info |

Los envía `wordpress@casacontainer.info`, pero el SPF del dominio es `v=spf1 -all` (prohíbe enviar desde cualquier servidor). Es probable que los avisos se pierdan o caigan en spam.

## Medición y verificación
- GA4: **G-1M6Z3PJ4QK** (en la portada).
- AdSense: **ca-pub-7333712322602518** (en la portada y en /ads.txt).
- Google Search Console: verificado por **DNS** (registro TXT `google-site-verification`, se conserva). No hay etiqueta meta.
- Bing: no hay meta ni BingSiteAuth.xml.
- Otros TXT en DNS: verificación de OpenAI (se conserva).
- robots.txt de Yoast, mapa en /sitemap_index.xml (solo páginas). No hay llms.txt.

## Search Console (ojo: el ZIP es de **3 meses**, no de 16)
- 30 ago – 29 nov 2026: **144 clics, 18.576 impresiones**. Argentina 61 clics, México 26, España 24.
- Páginas con algún clic: 62 de 214. Sin clics: 152. Sin ninguna impresión: 24.
- Las que más traen: /cordoba-argentina/ (19), /tucuman/ (18), /chihuahua/ (11), /argentina/, /corrientes/, /paraguay/ (6), /40-pies/, /mendoza/ (4).
- Todas las URL de Search Console están en el XML. El mapa del sitio coincide con el XML.

## Fallos del original
1. **Enlaces rotos**: 15 páginas enlazan a `/españa/` (da 404; la buena es `/espana/`). 1 enlace a `/Valencia/` (funciona en WordPress, en la web nueva debe ser `/valencia/`).
2. **Botones sin destino**: «Interior» en /por-dentro/ y «Haz clic aquí» en /proyecto-casa-contenedor/.
3. **50 entradas de menú sin enlace** (`#`). Seguramente son cabeceras de desplegable; se mira en la Fase 1.
4. **Redirecciones en cadena** en la web viva: /elda/ → /siero/ → /villareal/ y /san-bartolome-de-tirajana/ → /calvia/. Las páginas de Elda, Siero y San Bartolomé existen en el XML, pero hoy no se ven.
5. **Página «en obras»**: /100m2/ dice «Estamos realizando modificaciones en esta pestaña…».
6. H1: todas tienen uno y ninguna tiene dos. No hay títulos, H1 ni descripciones repetidos.
7. **Legales**: en el XML están vacías (las pinta el plugin Adapta RGPD), pero en la web viva tienen texto y titular. Se bajan de la web en la Fase 1.
8. No hay páginas con error 500.
9. En la portada no hay teléfono, WhatsApp, correo ni redes visibles.

## Texto repetido entre páginas
- **205 de 214 páginas tienen más del 75 % de su texto igual que otras páginas.** La media es del 90 %.
- En total hay unas 595.000 palabras. La mayor parte es la misma plantilla repetida en cada ciudad (las mismas 8 frases aparecen en 211 páginas).
- El detalle por página está en `informes/repetido-por-pagina.json`.
- Para Google es el mayor riesgo de la web: muchas páginas casi iguales que solo cambian el nombre de la ciudad.

## Enlaces externos
- casascontenedores.es, desde 2 páginas.
