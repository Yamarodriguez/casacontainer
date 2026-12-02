# casacontainer.info — migración de WordPress a Astro
Usuario no técnico: castellano de España, de tú, sin jerga. Lo hace Claude.
Cada informe dice el estado (local / commit / main publicado).

## Decisiones
Diseño: el mismo estilo de ahora (colores, fotos, contenido y orden), con maquetación más limpia y profesional. NO tocar textos ni nada del contenido.
Países: todo en la raíz con menú por país (como ahora) · Títulos: los de ahora
Arreglos aprobados 01-12 (src/data/cambios-aprobados.json): /españa/->/espana/, /Valencia/->/valencia/, 301 directos de Elda/Siero/San Bartolomé, SPF en Fase 7. Botones sin destino: igual.
Repetido: se deja tal cual (90 % de media) · Sin clics [pendiente: falta Search Console de 16 meses] · DNS en OVH

## Datos
GA4 G-1M6Z3PJ4QK · AdSense ca-pub-7333712322602518 (mensaje UE: pendiente)
Verificación Google: DNS (TXT, se conserva) · Bing: ninguna
Formulario avisa a casacontainer@casacontainer.info (presupuesto y catálogo)
Titular: el del aviso legal actual (pendiente de confirmar) · teléfono/WhatsApp/correo/horario [pendiente]
Servicios sí [pendiente] / no [pendiente] · Palabras prohibidas [pendiente]
Páginas con visitas: 62 de 214 (3 meses) · top /cordoba-argentina/ /tucuman/ /chihuahua/
Repositorio [pendiente; gh no instalado] · Netlify [pendiente] · DNS y correo en OVH (SPF -all: revisar)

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
Diseño APROBADO por el usuario el 01-12-2026 («Apruebo el diseño»). Pendiente: publicar en netlify.app con noindex (GitHub y Netlify del usuario). Sin commit.
Siguiente: Fase 5 (Formulario). Rollup va en WebAssembly (Windows bloquea el nativo).
Diseño: paleta y letras en public/diseno/base.css; colores por bloque en scripts/estilos-diseno.mjs (colorDe). No bloquea: teléfono/WhatsApp/redes, captura DNS, logo, Search Console de 16 meses.
SEO (Fase 4): datos de Yoast en site.json → yoast. npm run auditar (dentro de todo) compila dist-auditoria/ con AUDITORIA_INDEXAR=1 y revisa como Google; detalle en informes/auditoria-seo.json.
Noindex como ahora: aviso legal y privacidad; cookies sí se indexa. FAQPage solo en la portada (3 preguntas repetidas en 211 páginas).
25 ciudades sin enlaces añadidas a «Provincias» del menú de España (aprobado 02-12; cambios-aprobados.json → menu_anadidos, lo aplica Header.astro).
«contendores» corregido en los datos para Google (aprobado 02-12). Dudas abiertas (informes/fase-4.md): mensaje UE, datos del aviso legal.
Restos sin efecto de la otra web: src/lib/paises.mjs, ajuste de menú en Header.astro, Relacionadas.astro (sin usar).
