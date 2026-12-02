# Análisis SEO y AEO de casacontainer.info

Fecha: 02-12-2026 · Estado: **solo en local, sin commit, nada publicado**.

- **SEO**: lo que hace falta para salir arriba en Google.
- **AEO**: lo que hace falta para que las respuestas de inteligencia artificial (ChatGPT, Gemini, el resumen con IA de Google, Perplexity…) usen tu web y la citen.

## De dónde salen los datos

- **Search Console**: 3 meses, del 30-08 al 29-11-2026, el único periodo que tenemos (falta el de 16 meses).
- **Tu web nueva**: las 214 páginas, revisadas con la auditoría de la Fase 4 (`npm run auditar`, 0 fallos).
- **Velocidad**: medida en móvil en 5 páginas (portada, Tucumán, Madrid, presupuesto y precios).
- **Competencia**: una búsqueda en Google. Es **orientativa**, porque no abrí sus páginas ni tenemos una herramienta de posiciones (tipo Ahrefs o Semrush).

No he cambiado nada de la web para hacer este análisis.

---

## 1. Resumen

**Lo mejor que tiene tu web** es la base técnica:

- Todas las páginas conservan su dirección.
- Las redirecciones están bien hechas.
- No hay enlaces rotos.
- Los datos para Google y para las IA son correctos.
- En móvil carga rápido: lo principal se ve en 1,4–1,6 s y la página no da saltos.

Al cambiar a Astro no se pierde nada de esto, y algo mejora.

**El problema no es técnico, es el contenido.** Google enseña mucho tu web (18.576 veces en 3 meses) pero casi nadie entra (142 clics, el 0,8 %). Hay tres motivos:

1. **España**:
   - Es más de la mitad de lo que enseña Google: 10.426 veces.
   - Pero sales en la posición 72 de media (página 8) y entra 1 de cada 435.
   - Las 115 páginas de ciudades españolas son casi iguales entre sí (un 92 % del texto se repite) y Google no las considera útiles.
2. **Te buscan para otra cosa**:
   - Muchas búsquedas son de alguien que quiere **comprar o alquilar un contenedor** («container Sevilla», «casetas de obra»), no una casa contenedor.
   - Esas búsquedas suman 7.377 veces y solo 5 clics.
   - No es tu público: no merece la pena perseguirlas.
3. **El precio**:
   - Es lo que más pregunta la gente: 145 búsquedas distintas y 1.772 veces enseñado.
   - Pero tu página de precios está en la posición 85 y sus precios son de 2023.

**Lo que sí funciona es Argentina y Latinoamérica**:

- 42 páginas que traen 99 de los 142 clics, con posición media 36.
- Argentina sola: 61 clics, posición 12,8.
- Ahí está lo más rentable: varias páginas están a un paso de la primera página de Google.

**Valoración general**: la base es buena, pero el contenido necesita trabajo. Las 3 prioridades:

1. Empujar a la primera página las búsquedas que ya están casi ahí: La Plata, «contenedores habitables», Córdoba, Tucumán y Mendoza.
2. Rehacer la página de precios con precios actuales y con fecha.
3. Dar a Google y a las IA los datos de la empresa: quién eres, teléfono, dónde estás y redes.

---

## 2. Búsquedas con más oportunidad (Search Console)

Cómo leer la tabla:

- **Posición**: el puesto medio en Google. Del 1 al 10 es la primera página.
- **Dificultad**: estimada por mí, porque no tenemos herramienta de medición.

| Búsqueda | Veces que salió | Clics | Posición | Qué busca la gente | Dificultad | Oportunidad | Qué hacer |
|---|---|---|---|---|---|---|---|
| casa container la plata | 60 | 0 | 11 | Comprar en su zona | Fácil | **Alta** | Mejorar /la-plata/ (está a 1 puesto de la página 1) |
| contenedores habitables | 36 | 2 | 11 | Informarse y comprar | Media | **Alta** | Mejorar la portada o la página general con ese nombre |
| container habitables | 26 | 1 | 12 | Igual | Media | **Alta** | La misma página que la anterior |
| contenedor habitable | 12 | 0 | 10 | Igual | Media | **Alta** | La misma página |
| contenedores habitables en córdoba | 10 | 0 | 11 | Comprar en su zona | Fácil | **Alta** | Mejorar /cordoba-argentina/ |
| contenedores en córdoba precios | 13 | 0 | 13 | Precio en su zona | Fácil | **Alta** | Precios en pesos en /cordoba-argentina/ |
| casa container precio en córdoba | 9 | 2 | 12 | Precio en su zona | Fácil | **Alta** | Lo mismo |
| container tucuman | 13 | 0 | 16 | Comprar en su zona | Fácil | **Alta** | Mejorar /tucuman/ (es la segunda con más visitas) |
| containers mendoza | 13 | 0 | 17 | Comprar en su zona | Fácil | Media | Mejorar /mendoza/ |
| casas con contenedores | 41 | 0 | 17 | Informarse | Media | Media | Portada |
| casas con contenedores maritimos | 12 | 0 | 14 | Informarse | Media | Media | Portada |
| comprar casa contenedor | 11 | 0 | 19 | Comprar | Media | Media | Página de presupuesto |
| casas contenedores precios y modelos | 10 | 0 | 15 | Precio y modelos | Media | Media | Precios y catálogo, enlazados entre sí |
| container habitacional / contenedores habitacionales | 15 | 1 | 9–16 | Informarse | Fácil | Media | Portada |
| casa de contenedores | 83 | 1 | 21 | Informarse | Difícil | Media | Portada |
| casa container | 242 | 2 | 43 | Informarse | Difícil | Media | Portada (mucho volumen, lejos de la página 1) |
| casas containers | 172 | 1 | 48 | Informarse | Difícil | Media | Portada |
| casas contenedores | 138 | 2 | 41 | Informarse | Difícil | Media | Portada |
| casas de contenedores | 106 | 2 | 40 | Informarse | Difícil | Media | Portada |
| casa container 20 pies / plano 40 pies | 15 | 2 | 15–21 | Medidas y planos | Fácil | Media | /20-pies/ y planos |
| Todas las de **precio** (145 búsquedas distintas) | 1.772 | 5 | ~70–85 | Precio | Media | **Alta** | Rehacer /precios/ (ver el apartado 4) |
| Preguntas («cuánto cuesta», «es legal»…) | 152 | 0 | ~70–90 | Respuesta directa | Media | Media | Respuestas cortas y claras (ver el apartado 7, IA) |
| «container + ciudad española» (261 búsquedas) | 6.666 | 5 | 60–83 | **Comprar o alquilar un contenedor** | — | Baja | No perseguirlas: no es tu negocio |
| casetas de obra (25 búsquedas) | 711 | 0 | 60–80 | Caseta para una obra | — | Baja | No perseguirlas |

Otras páginas que ya están cerca de la página 1:

- Argentina: /neuquen/, /entre-rios/, /rosario/.
- España: /vitoria/, /motril/.
- México: /oaxaca/.
- Generales: /20-pies/ y /casa-con-4-contenedores/.

Un dato curioso: Google ya enseña los enlaces del índice de cada página («Tabla de contenidos») como accesos directos debajo del resultado. En la web nueva se han conservado igual.

---

## 3. Problemas en las páginas

| Página | Problema | Gravedad | Arreglo | ¿Cambia texto? |
|---|---|---|---|---|
| 115 ciudades de España | El texto se repite un 92 % entre unas y otras: para Google son casi la misma página | **Alta** | Darle a cada ciudad algo propio (normas del ayuntamiento, clima, ejemplos, transporte) o juntar las que no traen visitas | Sí |
| /precios/ | Posición 85, 881 veces enseñada y 0 clics. Precios de 2023 | **Alta** | Precios actuales, con fecha y por tamaño (20 y 40 pies), en una tabla | Sí |
| /tucuman/ y otras de Argentina | Precios en **euros** en una página para Argentina | **Alta** | Pesos o dólares, con fecha | Sí |
| 154 páginas | Última actualización en 2023 | Media | Al mejorar una página, poner la fecha de revisión | Sí |
| 54 páginas | Título de más de 60 letras: Google lo corta | Media | Acortarlos (la decisión actual es dejar los títulos de ahora) | Sí (título) |
| Todas | Todas las descripciones siguen la misma plantilla con ✅ | Media | Escribir las 20 más vistas a mano | Sí |
| Varias | Erratas: «Descagra», «martimos», «conteiner» | Baja | Corregirlas, como se hizo con «contendores» | Sí |
| Muchas fotos | El texto alternativo es el nombre del fichero; en /tucuman/ hay 2 vacíos | Baja | Describir la foto en 4–8 palabras | Sí (texto oculto) |
| Aviso legal, privacidad y cookies | Sin descripción (tampoco la tenían en WordPress) | Baja | Opcional | Sí |
| Todas | Un solo título principal, dirección única (canonical) y migas: **bien** | — | — | — |

Todo lo de esta tabla cambia textos. Por la regla del proyecto, **no se toca nada sin que tú lo apruebes**.

---

## 4. Contenido que falta

| Tema | Por qué importa | Formato | Prioridad | Esfuerzo |
|---|---|---|---|---|
| Precios actuales por país (España, Argentina, México) | Es lo que más se busca: 1.772 veces en 3 meses | Una tabla con fecha en /precios/ y una línea de precio en cada país | **Alta** | Medio día, pero necesito precios reales tuyos |
| ¿Es legal vivir en un contenedor? Licencia y permisos | La competencia (hola.com, idealista) escribe de esto. Es una pregunta típica a las IA | Página-guía nueva | **Alta** | Medio día |
| Quiénes somos y contacto | Google y las IA dan más confianza a una web con empresa visible | Página nueva | **Alta** | 1–2 horas, con tus datos |
| Cuánto dura una casa contenedor y cómo se aísla | Preguntas frecuentes en la competencia | Guía | Media | Medio día |
| 20 pies frente a 40 pies | Ya hay búsquedas («casa container 20 pies precio») | Página de comparación | Media | 2–3 horas |
| Argentina: pesos, provincias y casos reales | Es tu mercado fuerte | Mejorar las 10 páginas de Argentina con más visitas | **Alta** | Varios días |

Todo esto sería **contenido nuevo**: va en una fase aparte y siempre con tu aprobación, usando solo datos reales.

---

## 5. Comprobación técnica

| Comprobación | Estado | Detalle |
|---|---|---|
| Se conservan todas las direcciones | ✅ Bien | Las 214 páginas, igual que ahora |
| Redirecciones | ✅ Bien | Elda, Siero y San Bartolomé van directas, sin cadenas |
| Enlaces rotos | ✅ Bien | 0 |
| Mapa del sitio | ✅ Bien | 209 páginas, con fecha y fotos (no incluye las que no se deben indexar) |
| robots.txt | ✅ Bien | Deja pasar a Google y a las IA |
| Dirección única de cada página (canonical) | ✅ Bien | En todas |
| «No indexar» | ✅ Bien | Solo aviso legal y privacidad, como ahora. El interruptor general sigue apagado hasta la Fase 7 |
| Datos para Google (schema) | ✅ Bien | Empresa, web, página y migas en todas; preguntas frecuentes en la portada |
| Seguridad (https) | ✅ Bien | Netlify lo pone solo |
| Móvil | ✅ Bien | Igual que la web de ahora |
| Velocidad: lo principal (LCP) | ✅ Bien | 1,4–1,6 s en móvil (Google pide menos de 2,5 s) |
| Velocidad: saltos (CLS) | ✅ Bien | 0 |
| Respuesta al tocar (INP) | ⚠️ Sin medir | Hace falta la web publicada para medirlo |
| Peso de la página | ✅ Bien | Unos 1,9 MB y 26–28 ficheros. La hoja de estilos de WordPress pesa 804 KB, pero ya viene comprimida y al enviarla quedan unos 82 KB (comprobado el 02-12: comprimirla más solo ahorraría 1 KB) |
| Contenido repetido | ⚠️ Aviso | Un 92 % de media (ver el apartado 3) |
| Textos alternativos de las fotos | ⚠️ Aviso | Nombres de fichero |
| Bing | ❌ Falta | La web no está verificada en Bing, y ChatGPT busca con Bing |
| Search Console de 16 meses | ❌ Falta | Solo tenemos 3 meses: no se ven ni la temporada ni la tendencia |

---

## 6. Competencia (orientativa)

Viene de una búsqueda en Google, sin abrir las páginas ni medir sus posiciones.

| | Tu web | Medios y portales (idealista, habitissimo, realadvisor, hola.com, El Español) | Directorios y empresas locales (Páginas Amarillas, QDQ, empresas de Murcia) |
|---|---|---|---|
| Qué tipo de web es | Informativa, por ciudades | Artículos y guías | Listados de empresas |
| Fuerza en Google | Baja en España, media en Argentina | Muy alta | Alta en búsquedas locales |
| Temas que tratan | Ciudades, diseños y planos | Precio, legalidad, ventajas e inconvenientes, casos reales | Contacto y ubicación |
| Actualización | 2023 | 2025–2026 | Continua |
| Quién gana | En Argentina y México, **tú** (en Tucumán no hay webs específicas de casas contenedor) | En España, ellos | En «container + ciudad», ellos |

**Conclusión**: en España es muy difícil ganar a idealista o a hola.com en las búsquedas generales. Donde tienes sitio es Latinoamérica y las búsquedas concretas («precio casa contenedor 20 pies», «contenedores habitables en Córdoba»).

---

## 7. AEO: que las IA te usen y te citen

### Lo que ya está bien

- robots.txt no bloquea a nadie, así que los robots de las IA (ChatGPT, Claude, Perplexity, Gemini) pueden leer la web. Es la misma regla que había en WordPress.
- Hay un fichero `llms.txt`: un índice de la web pensado para las IA.
- Los datos de empresa, web y migas son correctos y están en todas las páginas.
- Las preguntas frecuentes están marcadas en la portada, una sola vez, para que no cuenten como repetidas.
- El índice de cada página tiene enlaces internos a cada apartado. A las IA les ayuda a citar un trozo concreto.

### Lo que falta, por orden

1. **Quién está detrás.** Las IA desconfían de las webs sin empresa visible: no hay página de «quiénes somos», teléfono, dirección ni redes. **Necesito tus datos** (están pendientes en CLAUDE.md). Con ellos los añado a los datos para Google sin cambiar ningún texto.
2. **Respuesta corta al principio.** Las IA copian la frase que responde directamente, por ejemplo: «Una casa contenedor de 20 pies cuesta entre X y Y € en 2026». Ahora las páginas empiezan con una introducción general. Cambia texto: necesita tu aprobación.
3. **Precios y fechas visibles.** Una IA no va a citar un precio de 2023. Poner «Actualizado: mes y año» ayuda mucho.
4. **Preguntas frecuentes propias de cada página.** Ahora hay 3 preguntas iguales en 211 páginas. Con 3–4 preguntas reales por ciudad o tema, cada página sería citable. Es contenido nuevo: necesita tu aprobación.
5. **Bing Webmaster Tools.** ChatGPT y Copilot buscan con Bing. Recomiendo darlo de alta al publicar (Fase 7), con el mapa del sitio. Es gratis.
6. **Limpiar `llms.txt`.** ✔️ Hecho el 02-12: sin los ✅ de las descripciones de Google, solo en ese fichero (la web no cambia).

---

## 8. Plan por prioridades

### Rápido: esta semana, sin cambiar textos

| Qué | Impacto | Esfuerzo | Depende de |
|---|---|---|---|
| ✔️ **Hecho (02-12)**: quitar los ✅ de `llms.txt` (solo ese fichero) | Bajo | 15 min | — |
| Añadir teléfono, dirección y redes a los datos para Google | Medio | 30 min | Tus datos |
| ✔️ **Anotado (02-12)** en CLAUDE.md: alta en Bing en la Fase 7 | Medio | 15 min (al publicar) | Publicar |
| ~~Comprimir la hoja de estilos~~: descartado, ya viene comprimida (ahorraría 1 KB) | — | — | — |

### Rápido, pero cambia textos (necesita tu «sí»)

| Qué | Impacto | Esfuerzo |
|---|---|---|
| Corregir las erratas «Descagra», «martimos» y «conteiner» | Bajo | 15 min |
| Quitar los euros de las páginas de Argentina | Medio | 30 min (necesito precios reales o quitar la cifra) |
| Texto alternativo de las fotos de las 10 páginas más vistas | Bajo | 1 hora |

### De fondo: para los próximos meses, después de publicar

| Qué | Impacto | Esfuerzo | Depende de |
|---|---|---|---|
| Rehacer /precios/ con tabla, fecha y respuesta corta | **Alto** | Medio día | Precios reales tuyos |
| Mejorar las 10 páginas de Argentina y México que están cerca de la página 1 (La Plata, Córdoba, Tucumán, Mendoza, Neuquén, Rosario, Entre Ríos, Oaxaca…) | **Alto** | 3–5 días | Tu aprobación para cambiar texto |
| Página «quiénes somos y contacto» | **Alto** (sobre todo para las IA) | 2 horas | Tus datos |
| Guía «¿Es legal vivir en una casa contenedor?» | Medio-alto | Medio día | Fuentes oficiales |
| Decidir qué hacer con las 115 ciudades de España: darles contenido propio o juntar las que no traen nada | Alto, pero arriesgado | Varios días | Search Console de 16 meses |
| Preguntas frecuentes propias por página | Medio | Por página | Tu aprobación |

Antes de tocar las páginas de España conviene ver los **16 meses** de Search Console. Con 3 meses no se sabe si alguna ciudad trae visitas en otra época del año.

---

## Fuentes de la competencia

Son resultados de búsqueda que no he abierto:

- [idealista: casas contenedor en España, precios y modelos (2026)](https://www.idealista.com/news/node/797144)
- [habitissimo: presupuesto para construir una casa con contenedores](https://www.habitissimo.es/presupuestos/construir-casa-con-contenedores)
- [realadvisor: casas contenedor](https://realadvisor.es/es/blog/casas-contenedor)
- [hola.com: vivir en un contenedor en España, licencias y sanciones](https://www.hola.com/al-dia/20260122879391/vivir-contenedor-legal-espana-licencia-sanciones/)
- [El Español: empresario de casas contenedores](https://www.elespanol.com/alacant/economia/20251101/daniel-ropero-empresario-casas-contenedores-vida-util-siglo-trt/1003743995032_0.html)
- [Páginas Amarillas: contenedores en Murcia](https://www.paginasamarillas.es/a/contenedores/murcia/)
- [QDQ: contenedores en Murcia](https://www.qdq.com/a/contenedores/murcia)
