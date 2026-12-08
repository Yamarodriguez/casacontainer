# Análisis SEO a fondo de casacontainer.info (método del máster)

Fecha: 07-12-2026 · Estado: **análisis en local, sin cambios en textos ni en la web publicada.** Lo que se propone aquí necesita tu sí, punto por punto.

Se ha seguido el método del máster SEO (skill seo-master) en su orden: palabras clave → arquitectura → URLs → encabezados → contenido → títulos y descripciones → enlazado → técnico → enlaces externos, más seguimiento, internacional y local. Después se han pasado las demás skills de SEO (apartado 11).

Material de trabajo, en esta carpeta:
- [keyword-research.xlsx](keyword-research.xlsx): las 1.000 búsquedas de Search Console clasificadas por intención, con una pestaña por grupo, la demanda por ciudad y las sugerencias de Google por país.
- [arquitectura.xlsx](arquitectura.xlsx): el árbol de páginas con la búsqueda que capta cada una, y los temas que no tienen página.
- [auditoria-onpage.csv](auditoria-onpage.csv): las 209 páginas del mapa, una por fila (título, descripción, H1, palabras, imágenes…), sacado con el script del máster.
- [competencia.md](competencia.md): quién sale en Google y qué hace mejor.
- [tareas.md](tareas.md): la lista de tareas priorizada, con quién la hace y cómo se comprueba.
- Se apoya en el estudio del 04-12 ([../estudio-seo-04-12/estudio-seo.md](../estudio-seo-04-12/estudio-seo.md)) y no lo repite.

---

## 1. En pocas palabras

1. **El 43 % de las veces que sale la web en Google es para búsquedas que no son suyas.** «container Murcia», «container Córdoba», «casetas de obra en Málaga»: gente que quiere comprar o alquilar un contenedor o una caseta, no una casa. Eso infla las impresiones de España y hunde su posición media (72). No es un fallo que haya que perseguir: es ruido que hay que quitar al medir.
2. **El dinero está en tres grupos y los tres van mal:** precios (posición 78), diseños y planos (62) y la búsqueda genérica «casa contenedor» (47). La página de precios es la que más se enseña de las temáticas (881 impresiones) y no ha traído ni un clic en 3 meses.
3. **Lo que funciona es lo local de Latinoamérica:** Tucumán, Chihuahua, Córdoba (Argentina), La Plata, Panamá están entre las posiciones 7 y 25. Justo lo que el máster llama «páginas clonadas cambiando solo el nombre de la ciudad» funciona allí porque casi no hay competencia, no porque las páginas sean buenas. Es frágil.
4. **Hay páginas que compiten entre sí por lo mismo:** «interior» y «por dentro»; «precios» y «baratas»; la portada, «container» y «casa en un contenedor»; dos ciudades repetidas (Gerona/Girona, Orense/Ourense) y cuatro con el nombre mal escrito que nadie busca así.
5. **Google pide temas que la web no tiene:** casas contenedor plegables o expandibles (las «chinas» de Amazon), segunda mano, en cuotas, llave en mano, por número de dormitorios. Salen en el autocompletado de los 5 países revisados.
6. **El embudo está roto en dos sitios:** el catálogo que se ofrece no existe («será enviado cuando esté disponible»), y no se ve quién responde a los presupuestos.

## 2. Lo que falta saber del negocio (fase 0 del máster)

El máster empieza por el cliente: «¿qué keyword trae dinero y qué página la capta?». Hoy no se puede contestar del todo porque falta:

| Pregunta | Por qué importa |
|---|---|
| ¿De qué vive la web: anuncios, presupuestos que se pasan a empresas, o las dos? | Decide si se prioriza tráfico (anuncios) o búsquedas de compra (presupuestos) |
| ¿Quién contesta los presupuestos y en qué países? | Si nadie trabaja en México, posicionar «casa contenedor Chihuahua precio» trae contactos que no se pueden atender |
| ¿Hay catálogo, fotos o proyectos propios? | Es lo único que distingue de verdad una web de otra |
| ¿Qué cuenta como conversión en Analytics? | Sin eso no se sabe qué página trae negocio |

## 3. Palabras clave (keyword research)

**Fuente:** las 1.000 búsquedas principales de Search Console (30-08 a 29-11-2026) y el autocompletado de Google en España, Argentina, México, Colombia y Uruguay (07-12-2026).

**Lo que falta:** volúmenes de búsqueda mensuales y su reparto por meses (estacionalidad). El máster los saca del Keyword Planner de Google Ads, que pide una campaña activa, o de Semrush o Ahrefs. No están conectados, así que **no se ha inventado ningún volumen**: en el Excel pone «pendiente». Las impresiones de Search Console dicen cuántas veces salió la web, no cuánta gente busca.

### Grupos por intención

| Grupo | Búsquedas | Impresiones | Clics | Posición media | Qué página lo capta |
|---|---|---|---|---|---|
| «container + ciudad» sin «casa» (contenedores marítimos, almacenes) | 270 | 6.166 | 4 | 72 | Ninguna debería: otra intención |
| Genérica: casa container, casas contenedores… | 206 | 3.531 | 12 | 47 | La portada |
| Producto + lugar (ciudades y países) | 206 | 2.465 | 13 | 68 | Cada ciudad |
| Precios | 97 | 1.328 | 1 | 78 | /precios/ |
| Diseños y planos | 67 | 1.077 | 1 | 62 | /disenos/, /planos/ |
| Otros temas (casetas de obra…) | 88 | 655 | 0 | 73 | Ninguna |
| Empresas y venta | 35 | 233 | 0 | 53 | /empresas-…/ |
| Catálogo y fotos | 13 | 130 | 0 | 71 | /catalogo/, /fotos/ |
| Medidas (20 y 40 pies, m²) | 15 | 79 | 2 | 51 | /20-pies/, /40-pies/ |
| Permisos | 1 | 72 | 0 | 86 | /permisos/ |

(La posición media de cada grupo está ponderada por impresiones. El reparto en grupos es automático por palabras; está en el Excel para revisarlo.)

**Lectura del máster:**
- **Transaccionales** (las que traen dinero): precios, empresas y venta, presupuesto, producto + ciudad. Todas por encima de la posición 50 salvo las ciudades de Latinoamérica.
- **Mixtas** (la página de resultados decide): la genérica, diseños, medidas. Sin poder ver Google, no se puede confirmar si para «casa contenedor» Google quiere guías o vendedores. Hay que mirarlo en incógnito en cada país (tarea T-12).
- **Informacionales:** permisos, cuánto dura, ventajas. Casi no aparecen en los datos: la web no sale para ellas.

### Lo que Google sugiere y la web no tiene

| Tema | Dónde aparece | Comentario |
|---|---|---|
| Casa contenedor **plegable / expandible / china / Amazon** | Los 5 países | El tema nuevo más repetido. Puede que Google enseñe tiendas (Amazon, Mercado Libre): mirar la página de resultados antes |
| **Segunda mano** | España | Solo se menciona dentro del texto repetido |
| **En cuotas / financiada** | Argentina, Uruguay | Solo con información real de financiación |
| **Llave en mano / todo incluido** | España, México, Colombia | |
| **1, 2 o 3 dormitorios; dos plantas; en L** | Uruguay, Colombia, España | Encaja dentro de «diseños» o «medidas» |
| **Por dentro** | Argentina | Ya existe (/por-dentro/), pero compite con /interior/ |

## 4. Arquitectura (cómo se reparten las búsquedas entre páginas)

El árbol completo está en [arquitectura.xlsx](arquitectura.xlsx). Lo importante:

- **La portada debería ser la única página para «casa contenedor / casas contenedores».** Hoy 184 de los 209 títulos terminan con «- Casa contenedor - Casas contenedores» o parecido. Para Google, todas dicen ser la página principal de casas contenedor, y la portada se queda en la posición 44 con 89 impresiones.
- **Grupos con dos o más páginas para lo mismo** (lo que el máster llama canibalización):

| Intención | Páginas | Datos (3 meses) | Propuesta del máster |
|---|---|---|---|
| Interior de una casa contenedor | /interior/ y /por-dentro/ | 385 impr. (pos. 39) y 169 (pos. 53) | Una sola página; la otra, 301 |
| Precio | /precios/, /baratas/ | 881 (pos. 85) y 152 (pos. 78) | Mirar la página de resultados: si Google enseña lo mismo, una sola |
| Genérica | /, /container/, /casa-en-un-contenedor/ | 89 (pos. 44), 517 (pos. 63), 327 (pos. 68) | Diferenciar /container/ (usos de un contenedor) y /casa-en-un-contenedor/ (casa de un solo contenedor, junto a 20 y 40 pies) |
| Misma ciudad dos veces | /gerona/ y /girona/; /orense/ y /ourense/ | Casi sin impresiones | Una sola página por ciudad; la otra, 301 |

- **Nombres de ciudad mal escritos** en el título y el H1, que nadie busca así y que no tienen ninguna impresión: «Ricon de la victoria» (Rincón de la Victoria), «Torrejón de arroz» (Torrejón de Ardoz), «Sardañona del Valles» (Cerdanyola del Vallès), «Villareal» (Vila-real). La dirección (URL) también lleva la errata; se puede corregir el texto sin cambiar la dirección.
- **Córdoba (España) y Córdoba (Argentina)** comparten búsquedas: Google decide cuál enseñar por el país del que busca. Está bien resuelto con /cordoba/ y /cordoba-argentina/; solo hay que vigilarlo.

**Internacional.** Un solo dominio en español para 16 países, todo en la raíz, con menú por país: es lo que se decidió y no se cambia. El máster usaría subcarpetas por país (/ar/, /mx/) si cada país tuviera contenido propio; hoy no lo tiene, así que mover direcciones no aportaría nada. Tampoco procede hreflang: no hay páginas gemelas por país. Lo que sí pide el máster y falta: **localizar lo que cambia por país** (moneda, normativa, precios) y hacer el estudio de palabras clave **por país**, no traducir.

## 5. Técnico (lista de comprobación del máster)

| Comprobación | Estado | Detalle |
|---|---|---|
| robots.txt sin bloqueos | Bien | No bloquea nada; el mapa se anuncia al encender Google |
| Mapa del sitio solo con páginas buenas | Bien | 209 direcciones, todas 200, indexables y con canonical propio |
| Una sola versión del dominio | Pendiente | https sin www: se comprueba el día del cambio |
| Sin cadenas de redirección | Bien | Elda, Siero y San Bartolomé van directas a su destino |
| Enlaces internos a páginas 200 | Bien | 0 enlaces rotos |
| Direcciones con parámetros | Arreglado en local (04-12) | Las antiguas ?p=ID vuelven a llevar a su página |
| Contenido sin depender de JavaScript | Bien | Todo está en el HTML |
| Velocidad (Core Web Vitals) | Bien en laboratorio | Carga del elemento principal 1,4-1,6 s (límite 2,5 s), sin saltos (0). La respuesta al clic (INP) solo se mide con visitas reales, tras el lanzamiento |
| Un H1 por página, único y distinto del título | Bien | 209 de 209 |
| Datos estructurados | Bien | Válidos. Las preguntas frecuentes de la portada ya no dan resultado especial en Google (retirado en mayo de 2026); no hacen daño |
| Imágenes | Casi bien | Todas con medidas salvo 5 en /planos/; 2 por página con texto alternativo vacío |
| Icono, copia de netlify.app, caché | Arreglado en local (04-12) | Pendiente de subir |
| **Política de cookies vacía** | **Mal** | La página existe, se indexa y no tiene texto (7 palabras: el título). Ya estaba vacía en WordPress. Con Analytics y AdSense, la ley pide explicar las cookies. Es también una página vacía indexada |

## 6. On-page (títulos, descripciones, encabezados)

Revisadas las 209 páginas del mapa con el script del máster ([auditoria-onpage.csv](auditoria-onpage.csv)):

| Elemento | Resultado | Referencia del máster |
|---|---|---|
| Título | Mediana 56 caracteres; **54 pasan de 60** (se cortan) | ~50-60, palabra clave a la izquierda, marca al final |
| Título repetido | 0 iguales, pero **184 repiten la coletilla** «Casa contenedor - Casas contenedores» | Sin relleno de palabras clave |
| Descripción | Mediana 132 caracteres; 11 cortas, 1 vacía (cookies) | ~120-155 |
| Emojis ✅ | **En 208 descripciones** | Google suele quitarlos |
| Errata «contendores» | En 11 títulos o descripciones | |
| H1 | 1 por página, ninguno repetido, ninguno igual al título | Bien |
| Palabras por página | Mediana 2.998 | No hay longitud obligatoria; lo que cuenta es que el texto sea distinto y útil |
| Portada | Título «Casa container - Casa contenedor - Casas contenedores»: la marca va primero, como pide el máster para la portada | Bien, aunque la marca es la propia palabra genérica |

El máster recuerda que Google reescribe los títulos que están sobreoptimizados. Con la coletilla repetida en 184 páginas, es probable que lo esté haciendo (no se puede ver sin Search Console con más detalle). **Cambiar títulos es cambiar textos: necesita tu aprobación** y conviene decidirlo con los 16 meses de datos.

## 7. Enlazado interno

Ya analizado el 02-12 ([../enlazado-interno.md](../enlazado-interno.md)) y en parte aplicado (migas visibles, bloque «Otras ciudades»):
- Todas las páginas a 1 o 2 clics de la portada; ninguna huérfana; 0 enlaces rotos. Cumple la regla de «3 clics o menos».
- La fuerza va al bloque común (33 páginas temáticas, 207 enlaces cada una) y las ciudades que traen visitas reciben 2. El bloque «Otras ciudades» lo mejora; falta medirlo tras el lanzamiento.
- **Lo que añade el máster:** antes de empujar con enlaces, resolver las páginas que compiten entre sí (apartado 4). Enlazar dos páginas que compiten solo reparte la fuerza.

## 8. Contenido y embudo de venta

**Problema de base (ya visto el 04-12):** las 178 páginas de ciudad comparten el 92 % del texto. El máster lo llama *doorway pages* y Google lo trata como contenido masivo de poco valor desde 2024.

**El embudo según el máster:**

| Etapa | Búsquedas típicas | Página hoy | Gancho (lead magnet) | Estado |
|---|---|---|---|---|
| Conocer | qué es, cuánto dura, ventajas y desventajas, permisos | /ventajas-y-desventajas-…/, /permisos/, /tiempos-…/ | Guía «Antes de comprar una casa contenedor» (por país) | No existe |
| Comparar | precios, diseños, planos, 20 o 40 pies, plegable | /precios/, /disenos/, /planos/, /20-pies/, /40-pies/ | **Catálogo con modelos y precios fechados** | **Se ofrece, pero no existe**: al pedirlo sale «será enviado cuando esté disponible» |
| Comprar | presupuesto, empresas, venta, casa container + ciudad | /presupuesto-…/, /empresas-…/, ciudades | Presupuesto gratis | Existe el formulario; falta saber quién responde y activarlo en Netlify |

**Calendario de contenidos (propuesta, pendiente de volumen y de tu sí):**

| Orden | Tema | Intención | Etapa | Dónde | Enlaza a | Condición |
|---|---|---|---|---|---|---|
| 1 | Precios por país con fecha, moneda y fuente | Transaccional | Comparar | /precios/ y páginas de Argentina y México | /presupuesto-…/ | Solo con fuentes abiertas citables |
| 2 | Catálogo real | Mixta | Comparar | /catalogo/ | /presupuesto-…/ | Que tú tengas modelos reales |
| 3 | Casas contenedor plegables o expandibles | Mixta | Comparar | Página nueva | /precios/ | Mirar antes la página de resultados |
| 4 | Permisos en Argentina y México | Informacional | Conocer | /permisos/ o páginas de país | /presupuesto-…/ | Solo con normativa oficial citada |
| 5 | Segunda mano / en cuotas / llave en mano | Mixta | Comparar | Dentro de /precios/ o nuevas | /presupuesto-…/ | Solo con datos reales |

**Búsqueda con IA (2026):** el máster y Google coinciden en que no hay un «SEO para IA» aparte: lo que ayuda a que te citen es lo mismo (respuesta directa, datos propios con fecha, alguien identificable detrás). Ya está en el estudio del 04-12.

## 9. Enlaces de otras webs (link building)

- **Estado del proyecto según el máster: «heredado y estancado».** No se ha podido medir el perfil de enlaces: Ahrefs no está conectado (necesita autorización con /mcp) y Bing Webmaster aún no existe.
- **Regla del máster: primero el on-page.** Comprar o conseguir enlaces ahora, con páginas que compiten entre sí y 178 casi iguales, sería «empezar la casa por el tejado».
- **Cuando toque:** el método de los 5 pasos (artículos en medios que ya salen para búsquedas de conocer y comparar, que enlacen a la web). Candidatos vistos en la competencia: prensa económica argentina (iProfesional, Cronista), prensa local de Córdoba (InfoNegocios) y portales de presupuestos. Cuidado con medios que alojan contenido de terceros sin control (Google lo penaliza desde 2024) y marcar como `sponsored` lo que se pague.

## 10. Medición y seguimiento

- **Search Console:** propiedad de dominio verificada por DNS (bien). Al medir, **separar siempre** con filtros:
  - Búsquedas de casas frente a ruido: filtro de consulta «Coincide con la regex» `casa|vivienda|hogar|habitable` para ver solo lo que interesa, y «No coincide» para ver el ruido (contenedores marítimos, casetas de obra).
  - Por país: Argentina, México, España por separado (la media mezcla mercados muy distintos).
  - Por tipo de página: `/(precios|disenos|planos|catalogo|presupuesto-casa-contenedor)/` frente a ciudades.
- **Analytics (GA4):** definir como conversión la llegada a /gracias/ y /gracias/catalogo/. Hoy no consta que esté hecho.
- **Seguimiento de posiciones:** no hay ninguna herramienta activa. Propuesta: 20 búsquedas por país (las del Excel) y repetir la exportación de Search Console a las 4, 8 y 12 semanas del cambio de dominio.
- **Datos de 16 meses:** siguen pendientes. Sin ellos no se ve si hay temporada (estacionalidad) ni si la caída del −23 % es real.

## 11. Lo que han añadido las demás skills

Después del método del máster, que manda, se han pasado las demás skills de SEO como apoyo:

| Skill | Qué ha aportado | Dónde |
|---|---|---|
| searchfit-seo (analizador de competidores) | Quién sale en cada país y qué hace mejor: precios fechados en moneda local e identidad visible | [competencia.md](competencia.md) |
| seo-audit (plan de arreglos) | La lista de tareas con responsable, esfuerzo y cómo comprobarlas | [tareas.md](tareas.md) |
| seo-audit (Search Console, código técnico) | Ya pasadas el 04-12: datos de Google y revisión técnica del código | estudio del 04-12 |
| seo-aeo-geo-ultimate (27 capacidades: AEO, GEO, datos estructurados, programático…) | Ya pasada el 04-12; nada nuevo que añadir sin acceso a ChatGPT, Gemini o Perplexity | estudio del 04-12 |
| marketing (auditoría SEO) | Su tabla de oportunidades se ha cubierto con los grupos del apartado 3 y el Excel | keyword-research.xlsx |
| searchfit-seo (enlaces rotos, enlazado, datos estructurados, visibilidad en IA) | Sin hallazgos nuevos: 0 enlaces rotos; enlazado y datos estructurados ya revisados; visibilidad en IA bloqueada sin acceso a esos asistentes | — |

**Donde no coinciden:** el agente de competencia dice que solo hay «una FAQ de 3 preguntas en la portada». Es cierto para los datos estructurados, pero las páginas sí responden a 14 preguntas en el texto (visto el 04-12). Manda lo comprobado en el código.

## 12. Victorias rápidas y trabajo de fondo

**Rápidas (menos de un día, sin tocar textos o con un cambio pequeño):**
1. Subir los arreglos técnicos del 04-12 (ya hechos y comprobados en local).
2. Unir /interior/ y /por-dentro/, /gerona/ y /girona/, /orense/ y /ourense/ con 301 (tu sí; las páginas que se quitan casi no tienen visitas).
3. Corregir los 4 nombres de ciudad mal escritos en título y H1 (es texto: tu sí).
4. Política de cookies con texto real (la genera el plugin legal o tu gestor; tú decides).
5. Conversiones de /gracias/ en Analytics (tú en GA4, yo te guío).

**De fondo (semanas):**
1. Precios por país con fecha, moneda y fuente.
2. Quién está detrás y catálogo real (datos tuyos).
3. Contenido propio en las 5-10 ciudades de Latinoamérica que ya funcionan.
4. Títulos sin la coletilla repetida, empezando por la portada y las temáticas (con los 16 meses de datos).
5. Nuevas páginas (plegables, segunda mano…) tras confirmar volumen y resultados de Google.
6. Enlaces externos, cuando lo anterior esté hecho.

## 13. Limitaciones

- **Sin volúmenes de búsqueda** (Keyword Planner, Semrush o Ahrefs): el Excel usa impresiones y marca el volumen como pendiente.
- **Sin ver la página de resultados de Google:** el navegador de esta herramienta tiene Google bloqueado y el buscador disponible es de EE. UU. La intención de cada grupo es una deducción a confirmar.
- **Search Console no dice qué página sale para cada búsqueda:** las páginas que compiten entre sí se deducen de títulos, encabezados e impresiones, no se miden.
- **Sin acceso a Ahrefs ni Bing Webmaster:** no hay datos de enlaces externos.
- **Solo 3 meses de datos.**
- La revisión de páginas se hizo sobre la copia local, que es igual a la que se publicaría (mismo código que netlify.app más los arreglos del 04-12).
