# casacontainer.info — migración de WordPress a Astro
Usuario no técnico: castellano de España, de tú, sin jerga. Lo hace Claude.
Cada informe dice el estado (local / commit / main publicado).

## Decisiones
Diseño: NUEVO del 15-12-2026, APROBADO con una muestra («Sí, a toda la web»; pidió algo más profesional que el de WordPress). Sustituye al aspecto de WordPress (02-12), que queda en el commit 35136b0. Textos, fotos, enlaces y orden: los mismos. NO tocar textos ni nada del contenido.
Países: todo en la raíz con menú por país (como ahora). Al final de las páginas, sin enlaces a otros países (15-12; portada: solo España y sus ciudades). hreflang en la portada y las 15 páginas de país. Páginas de tema por país (precios, permisos): después del lanzamiento, primero una muestra de Argentina y México con datos con fuente · Títulos: los de ahora
Arreglos aprobados 01-12 (src/data/cambios-aprobados.json): /españa/->/espana/, /Valencia/->/valencia/, 301 directos de Elda/Siero/San Bartolomé, SPF en Fase 7. Botones sin destino: igual.
Repetido: se deja tal cual (90 % de media) · Sin clics [pendiente: falta Search Console de 16 meses] · DNS en Netlify desde el 15-12 (antes OVH)

## Datos
GA4 G-1M6Z3PJ4QK · AdSense ca-pub-7333712322602518 (mensaje UE: pendiente)
Verificación Google: DNS (TXT, se conserva) · Bing: ninguna (darla de alta en la Fase 7 importando desde Search Console, aprobado 02-12: ChatGPT busca con Bing)
Formulario avisa a casacontainer@casacontainer.info (presupuesto y catálogo)
Titular: el del aviso legal actual (pendiente de confirmar) · teléfono/WhatsApp/correo/horario [pendiente]
Servicios sí [pendiente] / no [pendiente] · Palabras prohibidas [pendiente]
Páginas con visitas: 62 de 214 (3 meses) · top /cordoba-argentina/ /tucuman/ /chihuahua/
Repositorio github.com/Yamarodriguez/casacontainer (público, rama main) · Netlify: casacontainers.netlify.app · DNS y correo en OVH (SPF -all: revisar)

## Origen
XML bueno: origen/casacontainer.WordPress.2026-12-01.xml (los demás son trozos).
214 páginas (211 Elementor + 3 legales del plugin Adapta RGPD: bajarlas de la web viva).
Redirecciones vivas a conservar: /elda/ y /siero/ -> /villareal/ · /san-bartolome-de-tirajana/ -> /calvia/.
Detalle en informes/inventario.md.

## Reglas
Método: skill migrar-wordpress (reglas.md siempre; de fases.md solo la fase que toque).
Original intocable salvo petición; cambios en src/data/cambios-aprobados.json.
Nada inventado: solo fuentes abiertas. Todo a 0 antes de subir.
Agentes: no escriben en el proyecto. Una sola sesión por carpeta.

## Estado
Fases 0-4 hechas (informes/inventario.md, fase-1/2/3/4.md). todo y todo:visual a 0. Interruptor de Google: apagado.
Subido a GitHub el 02-12 (main, commit 8f9e2b3: fases 0-4 con el diseño nuevo). Netlify conectado el 04-12 (casacontainers.netlify.app, noindex).
02-12: el usuario ve el diseño nuevo «más feo que la verdadera» → VUELTA AL ASPECTO DE AHORA, aprobada y subida a GitHub (main) el 02-12 (informes/fase-3.md, último apartado). El diseño nuevo queda en el commit 8f9e2b3 y en borradores/diseno-nuevo-01-12/.
02-12, aprobado y subido a GitHub (main): migas visibles y bloque «Otras ciudades» (cambios-aprobados.json → migas_visibles, otras_ciudades; informes/enlazado-interno.md, npm run enlaces), retoques de diseño (public/original/mejoras.css; 2.ª tanda aprobada y subida el 04-12) y negritas en palabras clave (src/lib/negritas.ts, cambios-aprobados.json → negritas). Informe SEO+AEO: informes/analisis-seo-aeo.md.
Fase 5 (03-12, aprobado y subido a GitHub, main): formularios como ahora con Netlify Forms, textos del XML, /gracias/ y /gracias/catalogo/ noindex (informes/fase-5.md). Falta: activar formularios y aviso en Netlify y un envío real con permiso. Rollup va en WebAssembly (Windows bloquea el nativo).
Fase 6 (08-12, subida a GitHub el 09-12, main, e375aa5): velocidad en móvil LCP 1,4-1,6 s y CLS 0 en 5 páginas; fotos de fondo en webp (800 px en móvil) y paisaje del fondo fuera bajo 960 px, en scripts/estilos-originales.mjs → fondosLigeros (informes/fase-6.md). Siguiente: Fase 7 (lanzamiento), que necesita antes el envío real del formulario.
Diseño: src/lib/receta.ts mira qué lleva cada sección y le pone una clase d-…; el aspecto, en public/diseno/web.css y web.js. Se conserva el árbol de Elementor (Nodo/Widget). Final sin países: src/lib/paises-final.ts (cambios-aprobados.json → paises_final, diseno_nuevo); hreflang: src/lib/hreflang.ts (lo comprueba validar.mjs). Comparar con la web de ahora: npm run web-de-ahora (4400). No bloquea: teléfono/WhatsApp/redes, captura DNS, logo, Search Console de 16 meses.
SEO (Fase 4): datos de Yoast en site.json → yoast. npm run auditar (dentro de todo) compila dist-auditoria/ con AUDITORIA_INDEXAR=1 y revisa como Google; detalle en informes/auditoria-seo.json.
Noindex como ahora: aviso legal y privacidad; cookies sí se indexa. FAQPage solo en la portada (3 preguntas repetidas en 211 páginas).
25 ciudades sin enlaces añadidas a «Provincias» del menú de España (aprobado 02-12; cambios-aprobados.json → menu_anadidos, lo aplica Header.astro).
«contendores» corregido en los datos para Google (aprobado 02-12). Dudas abiertas (informes/fase-4.md): mensaje UE, datos del aviso legal.
04-12, aprobado y subido a GitHub el 08-12 (main, f337d8b): arreglos técnicos del estudio SEO (cambios-aprobados.json → arreglos_tecnicos): 301 netlify.app al encender Google, noindex en vistas previas, favicon.ico, ?v= en /original/, ?p=ID (scripts/reglas-netlify.mjs; comprobado en netlify.app el 08-12). Estudios: informes/estudio-seo-04-12/ y informes/analisis-seo-master-07-12/ (tareas.md); sus .json y .xlsx (datos de Search Console) solo en local.
08-12, aprobado («Sí, empieza») y subido a GitHub el 09-12 (main, 5c72000; comprobado en netlify.app): tareas T-5, T-6 y T-8 de informes/analisis-seo-master-07-12/tareas.md. /por-dentro/, /girona/ y /orense/ → 301 a /interior/, /gerona/ y /ourense/; nombres corregidos (Rincón de la Victoria, Torrejón de Ardoz, Sardañola del Vallés, Villarreal) y descripciones sin ✅ ni «contendores» (cambios-aprobados.json → redirecciones, nombres_corregidos, descripciones_limpias; scripts/textos-aprobados.mjs, al final de npm run generar).
09-12, aprobado («Sí, corrígelos») y subido a GitHub (main, 37c23b5; comprobado en netlify.app): «contendores» corregido en el título de /sanitarios/ y nombre bien escrito en el texto de la foto principal de esas 4 ciudades (cambios-aprobados.json → titulos_limpios, textos_de_fotos).
10-12, aprobado y subido a GitHub (main, cb45a4b; Netlify se lo saltó y salió publicado el 15-12 con afd6eab): «contendores» → «contenedores» en 29 encabezados de 17 páginas y su tabla de contenidos; párrafos sin tocar (cambios-aprobados.json → encabezados_limpios).
14-12, solo análisis, subido a GitHub el 15-12 («publica todo»): informes/estudio-seo-14-12/ (delivery-summary.md).
15-12, aprobado («Sí, corrígelos») y subido a GitHub el 15-12 (main, afd6eab; comprobado en netlify.app, 206 páginas): «contendor» → «contenedor» en los 6 encabezados que quedaban (/20-pies/, /40-pies/, /container-bar/) y fuera «( FOTO, ENLACE,..)» de 201 páginas (cambios-aprobados.json → encabezados_limpios, restos_quitados). El «(ENLACE)» suelto de /camping-containers/, quitado el 15-12 («Sí, quítalo»), subido a GitHub el mismo día.
15-12, Fase 7 preparada, sin empezar (informes/lanzamiento.md): Netlify ya publica; los formularios parecen sin activar; DNS iguales que el 01-12. El día del cambio, borrar también el AAAA. Search Console del 15-12 (3 meses, en origen/): sus 190 páginas funcionan en netlify.app. Espera al usuario: activar formularios en Netlify, envío de prueba, captura DNS de OVH y mensaje UE.
15-12, diseño nuevo en las 211 páginas, final solo con España y etiquetas de país: aprobado («Sí, publícalo») y subido a GitHub (main, a5cd725; comprobado en netlify.app, 206 páginas; informes/diseno-15-12.md). todo y todo:visual a 0. Formularios: el 16-12, con permiso, un envío de prueba de cada uno a netlify.app, los dos aceptados por Netlify; el usuario confirma que llegaron al correo.
16-12: EL DOMINIO YA ESTÁ EN NETLIFY (servidores DNS cambiados a Netlify el 15-12, 15:07 UTC, sin aviso). Al verlo: sin MX ni TXT (el correo del dominio no llega) y la web real con noindex. Interruptor de Google ENCENDIDO Y PUBLICADO el 16-12 («Sí, publícalo»; main, 4c03807): comprobadas en casacontainer.info las 206 páginas del mapa, sin noindex y con GA4 una sola vez. El usuario dice que los correos llegaron, pero a las 15:01 los servidores de Netlify seguían sin MX ni TXT: NO está resuelto. Los registros del correo los pone el usuario en Netlify (informes/lanzamiento.md, primer apartado).
16-12, análisis: informes/ciudades-espana-16-12/ (ciudades-que-faltan.md). Faltan de verdad 7 lugares (Gran Canaria, Lanzarote, Fuerteventura, La Palma, Jávea, Talavera de la Reina, Castilla y León); creados el mismo día (línea siguiente).
16-12, aprobado («Sí, publica todo») y subido a GitHub (main, 6002962; comprobadas en casacontainer.info las 223 páginas del mapa): 17 páginas nuevas con el molde de /madrid/ (las 7 que faltaban + Paterna, Torrijos, Chiclana, Crevillente, Menorca, Formentera, Güímar, Mar Menor, San Sebastián y Santiago). Textos con fuentes en src/data/lugares/; scripts/lugares-nuevos.mjs (npm run lugares-nuevos); cambios-aprobados.json → lugares_nuevos, menu_anadidos. todo y todo:visual a 0 (informes/lugares-nuevos-16-12.md).
17-12, aprobado («Sí, publícalas») y subido a GitHub (main): /precios-argentina/, /permisos-argentina/, /precios-mexico/ y /permisos-mexico/ con fuentes (src/data/temas/, npm run temas-pais; cambios-aprobados.json → temas_pais; informes/muestra-paises-17-12.md). todo y todo:visual a 0. En enero, revisar la oferta de TECTUME (acaba el 31-12-2026).
Restos sin efecto de la otra web: src/lib/paises.mjs, Relacionadas.astro, Cierre.astro y diseno.json (sin usar).
