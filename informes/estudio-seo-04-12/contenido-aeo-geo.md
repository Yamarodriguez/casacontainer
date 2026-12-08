# Contenido, páginas de ciudad, respuestas (AEO) y entidad (GEO)

Fecha: 04-12-2026 · Estado: **análisis en local, sin cambios en la web**. Las páginas se han leído de la copia construida (`dist/`), que es igual a la publicada en casacontainers.netlify.app.

Métodos usados: seo-page, seo-content, seo-programmatic, seo-aeo, seo-geo, seo-local, seo-video, seo-agentic (suite seo-aeo-geo-ultimate) y la lista de errores del máster BIGSEO (seo-master).

## 1. Páginas revisadas

| Página | Palabras | H2 | Fotos (sin texto alternativo) | Datos para Google |
|---|---|---|---|---|
| Portada `/` | 3.431 | 20 | 31 (2) | Organization, WebSite, WebPage, FAQPage |
| /tucuman/ | 3.225 | 19 | 32 (2) | Organization, WebSite, WebPage, BreadcrumbList |
| /cordoba-argentina/ | 3.223 | 19 | 32 (2) | ídem |
| /chihuahua/ | 3.135 | 19 | 32 (2) | ídem |
| /corrientes/ | 3.219 | 19 | 32 (2) | ídem |
| /madrid/ | 3.212 | 19 | 32 (2) | ídem |
| /espana/, /argentina/ | 3.412 / 3.208 | 20 | 32 (2) | ídem |
| /precios/ | 3.841 | 19 | 32 (2) | ídem |
| /planos/ | 4.677 | 25 | 37 (2) | ídem |
| /permisos/ | 3.296 | 20 | 32 (2) | ídem |
| /catalogo/ | 2.905 | 18 | 31 (1) | ídem |
| /presupuesto-casa-contenedor/ | 2.681 | 17 | 32 (2) | ídem |

## 2. Hallazgos

### C1. Las páginas de ciudad son la misma página con otro nombre (programático) — **alto**

- Mediana de texto repetido entre páginas: **92 %** (p25 90 %, p75 92 %; `informes/repetido-por-pagina.json`, 214 páginas).
- /tucuman/ frente a /corrientes/: solo 20 frases distintas, y en todas lo único que cambia es el nombre de la ciudad («Casa container precios y modelos Tucumán…», «Planos casas contenedores Tucumán»). Lo propio de cada ciudad es el mapa de Google y su titular.
- Google llama a esto *contenido a escala de poco valor* (scaled content abuse) cuando las páginas existen para captar búsquedas y no aportan nada distinto. No es una penalización automática, pero explica por qué 178 páginas de ciudad compiten entre sí y con la portada (ver el estudio de Search Console).
- Lo que haría útil cada página, sin inventar nada: datos reales y con fuente de esa ciudad o país (normativa o permisos del municipio, clima, moneda, empresas que de verdad trabajen allí, precios locales con fecha). **Solo con fuentes abiertas o datos que tú des**; si no hay datos de una ciudad, mejor que esa página se quede como está que rellenarla.

### C2. Precios en euros en páginas de Argentina y México — **alto**

- /tucuman/, /cordoba-argentina/, /chihuahua/ dicen precios en euros («…unos 3.500 euros») y no mencionan pesos ni dólares (0 apariciones).
- En Google, para «casas contenedores precios» salen noticias y portales con precios fechados y en la moneda local: idealista y El Español en España, Cronista e iProfesional en Argentina (US$ y pesos, 2026), habitissimo México (MXN). Búsqueda hecha el 04-12-2026 con un buscador de EE. UU., no con Google España; sirve como orientación.
- Para quien busca desde Tucumán, un precio en euros y sin fecha no responde a su pregunta.

### C3. Restos de borrador en todas las páginas — **medio**

- «( FOTO, ENLACE,..)» y «… precios casas container. **enlace**» aparecen en el texto de las 211 páginas (ya estaban en WordPress). Son notas que se olvidaron al escribir.
- Corregirlo es un cambio de texto: necesita tu aprobación.

### C4. Las respuestas existen, pero sin fecha ni fuente (AEO) — **medio**

- La portada y las ciudades responden a 14 preguntas: cuánto se tarda, cuánto dura, cuánto cuesta el contenedor, casas baratas… /planos/ responde a 15 (qué es un plano, qué incluye…). Es buena base para buscadores e IA: pregunta clara y respuesta debajo.
- Pero las cifras (contenedor usado de 6 m entre 1.000 y 1.500 €; nuevo de 1.500 a 3.000 €; transporte de 400 a 600 € por cada 200 km) **no llevan fecha ni fuente**. Una IA que compare fuentes preferirá las que sí la llevan (noticias de 2026).
- Las mismas 14 preguntas con las mismas respuestas en 178 páginas: para una IA, todas son la misma respuesta.
- Limitación: no hay acceso a ChatGPT, Gemini ni Perplexity desde aquí, así que no se ha comprobado qué responden hoy esos asistentes ni si citan la web. Por eso este apartado es una **revisión de preparación, provisional**, no una medición.

### C5. La web no dice quién está detrás (GEO y confianza) — **alto**

- No hay página de «Quiénes somos» ni de contacto con datos; la entidad «Casa container» solo tiene nombre, logo y correo en los datos para Google.
- Una búsqueda del nombre del dominio el 04-12-2026 no devuelve ninguna página de la web ni menciones de terceros (buscador de EE. UU.; orientativo).
- Los textos hablan en primera persona («nuestro equipo de expertos en diseño», «trabajamos con empresas registradas y profesionales») sin que se vea quién es ese equipo. Para Google (experiencia y confianza) y para las IA, una afirmación sin autor es menos citable.
- Lo que falta es información que solo tú puedes dar: titular (aviso legal, pendiente), teléfono, país, qué hacéis exactamente (¿informáis? ¿hacéis presupuestos? ¿cobráis a las empresas por aparecer?).

### C6. Títulos y descripciones (página a página) — **medio**

- Todos los títulos repiten la fórmula «X - Casa contenedor - casas containers»; la portada se llama igual que una página más. Ya estaba en el informe del 02-12; la recomendación sigue en pie: decidirlo con los 16 meses de Search Console.
- Las descripciones llevan ✅ y la errata «contendores» en varias (/precios/, /catalogo/, /planos/, /presupuesto-casa-contenedor/). Son textos: necesitan tu aprobación.
- Los H1 están bien (uno por página y con la palabra clave), salvo detalles de mayúsculas («PERMISOS DE CASAS CON CONTENEDORES», «casas contenedores precios» en minúscula).

### C7. Vídeos — **bajo**

- 7 páginas (20 pies, 40 pies, 2, 3 y 4 contenedores, bar, ventajas y desventajas) llevan 2 o 3 vídeos de YouTube de otros canales (youtube-nocookie). No son vídeos propios, así que no tiene sentido marcarlos como vídeo de la web para Google. Sin acción.

### C8. Formularios para personas y asistentes (agentes) — **bajo**

- Los dos formularios tienen etiquetas en cada casilla, campos obligatorios marcados, casilla de privacidad, aviso claro de error y de envío (revisado en la Fase 5). Un asistente que rellene el formulario por alguien lo puede hacer. Sin acción, salvo activar los formularios en Netlify.

### C9. SEO local — no aplica tal cual

- No hay negocio con dirección ni Perfil de Empresa en Google, así que lo de fichas, reseñas y horarios no aplica. Lo «local» de esta web son las páginas de ciudad, que van en C1.

## 3. Limitaciones

- Sin acceso a asistentes de IA (ChatGPT, Gemini, Perplexity, Copilot): sin medición de menciones ni citas.
- Las búsquedas de comparación se hicieron con un buscador de EE. UU., no con Google España, Argentina ni México.
- Sin volúmenes de búsqueda (no hay Keyword Planner, Semrush ni Ahrefs conectados): las prioridades salen de las impresiones de Search Console.
