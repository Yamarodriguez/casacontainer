# Fase 2 — Motor (1 de diciembre de 2026)

Estado: local, sin commit. **`npm run todo` a 0.** Falta publicarlo en netlify.app (necesita GitHub y Netlify).

## Resultado de las comprobaciones
| Comprobación | Resultado |
|---|---|
| Validador | 213 páginas (211 + 404 + gracias), 0 fallos, 1 aviso (shortcode del buscador en /empresas-…/, igual que en el original) |
| Encabezados | 208 páginas, 0 diferencias |
| Contenido (cada texto en su orden, fotos, enlaces, formulario, mapas, menú) | 208 páginas, 0 diferencias |
| SEO (título, descripción, mapa) | 211 páginas, 208 en el mapa, 0 diferencias |
| Maquetación (secciones, columnas y widgets, con sus clases) | 208 páginas, 61.402 elementos iguales, 0 diferencias |
| URL del mapa viejo (214) y de Search Console (444 filas) | Todas existen o redirigen |

## Qué se ha adaptado del kit (venía de otra web)
- Datos propios en `src/data/` (site, menús, SEO, legales, índices, fallos del original…). Sin textos nuevos: barra superior, bloque de cierre y relacionadas desactivados.
- **Secciones y columnas de Elementor**: toda casacontainer usa la maquetación antigua de Elementor y el kit solo traía la nueva. Añadidas al extractor, al pintado y al comparador.
- **Tabla de contenidos** (plugin Easy TOC, en 182 páginas, no está en el XML): sacada de la web viva con los mismos textos, anclas y anidado; plegada al entrar, como ahora.
- **Pestañas de la portada** (casas por país): ahora se pintan.
- **Formulario**: los campos reales de Contact Form 7 (nombre, teléfono, email, provincia/localidad, asunto/consulta y privacidad); «Enviar» en presupuesto y «DESCARGAR» en catálogo.
- **Legales**: el texto original de la web viva (en el XML están vacías). La de cookies también está vacía en la web viva: se deja igual.
- Pie con el menú de pie del original; logo y favicon del original.
- `netlify.toml`: 301 directos de Elda, Siero y San Bartolomé; fotos de /wp-content/uploads/ a /img/; mapas de Yoast al nuevo. El desvío de netlify.app al dominio, apagado hasta la Fase 7.
- robots.txt como el original (no bloquea nada); el mapa se anuncia al encender el interruptor.
- ads.txt con la cuenta de AdSense.

## Fallos del original que se mantienen (src/data/fallos-original.json)
Botones «Interior» y «Haz clic aquí» sin destino; /100m2/ «en obras»; 5 imágenes de /planos/ que apuntan a chat.openai.com (rotas también hoy); política de cookies vacía; el texto `[wpdreams_ajaxsearchlite]` en /empresas-…/.

## En este ordenador
Windows bloquea un componente nativo de la compilación (rollup): se usa su versión WebAssembly (`overrides` en package.json). sharp funciona.
