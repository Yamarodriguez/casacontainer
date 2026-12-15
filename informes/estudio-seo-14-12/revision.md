# Revisión completa de la web (14-12-2026): técnica, páginas, contenido, AEO y GEO

Estado: **análisis del 14-12, sin cambios en la web.** Subido a GitHub el 15-12. A1, A2 y A3 se resolvieron ese mismo día.

Qué se ha revisado:
- La web nueva tal como está compilada en el ordenador (`dist-auditoria/`, versión del 10-12, commit cb45a4b): 210 páginas, 206 indexables. Las cifras página a página están en [paginas.csv](paginas.csv).
- La copia publicada en `casacontainers.netlify.app` y la web de WordPress que sigue en `casacontainer.info`, el 14-12-2026.
- Búsquedas web del 14-12-2026 para ver qué fuentes usan los buscadores al responder preguntas de precio (el buscador es de EE. UU.: orientativo, no es Google España, Argentina ni México).
- Lo que ya decían el estudio del 04-12 (`informes/estudio-seo-04-12/estudio-seo.md`) y las tareas del 07-12 (`informes/analisis-seo-master-07-12/tareas.md`): aquí solo se repite lo necesario.

Hechos = medido hoy. Inferencias = marcadas como «probablemente» o «hipótesis».

---

## 1. Lo que ha cambiado desde el 04-12

Hecho y subido (main): arreglos técnicos (T-1), páginas repetidas unidas con 301 (T-5), nombres de ciudad corregidos (T-6), descripciones sin ✅ ni «contendores» (T-8), título de /sanitarios/ y 29 encabezados sin la errata en plural.

Comprobado hoy en la web compilada:

| Punto | Resultado |
|---|---|
| Páginas indexables | 206 (aviso legal y privacidad con noindex, como ahora) |
| Dirección canónica | correcta en las 206 |
| Un solo H1 por página | 206 de 206 |
| Títulos repetidos | 0 |
| Descripciones | 205 de 206 (falta la de cookies, como en WordPress); ninguna pasa de 160 caracteres |
| Mapa del sitio | 206 direcciones, todas con fecha; `/sitemap_index.xml` de WordPress redirige al nuevo |
| robots.txt | permite todo y apunta al mapa |
| llms.txt | existe, 205 líneas, todas con descripción |
| Datos para Google | Organization, WebSite y WebPage en todas; migas en 205; preguntas frecuentes (FAQPage) solo en la portada |
| Fotos y feeds de WordPress | `/wp-content/uploads/…` y `/feed/` redirigen bien en netlify.app |

**La base técnica sigue bien.** Lo que falla es contenido y confianza, como el 04-12.

---

## 2. Hallazgos nuevos o pendientes, por gravedad

### A1. Netlify sigue sin publicar el último cambio (alta, técnico)
- Hecho: en netlify.app, `/20-pies/` sigue diciendo «Casa 20 pies dos contendores + galería»; en la versión compilada en local pone «contenedores». La copia publicada es todavía la anterior a cb45a4b (10-12).
- Qué hacer: mirar en el panel de Netlify (Deploys) por qué se saltó la publicación y volver a lanzarla. Hasta entonces, lo que hay en GitHub y lo que se ve en la web no coinciden.
- Quién: tú (panel de Netlify), con mi ayuda paso a paso.

### A2. Quedan 6 encabezados con «contendor» en singular (media, texto)
- Hecho: el arreglo del 10-12 cambió «contendores» (plural), no «contendor» (singular). Siguen así: «Casa contendor 20 pies 1 container», «Casa de un contendor 20 pies», «Casa 1 contendor 20 pies» (/20-pies/), «Casa contendor de 40 pies y 1 de 20 pies + galería», «Casa 1 contendor 40 pies» (/40-pies/) y «Bar con contendor en la playa» (/container-bar/).
- Qué hacer: el mismo arreglo, para el singular. Es texto: necesita tu sí.
- En los párrafos la errata aparece unas 418 veces en 201 páginas; eso no entraba en lo que elegiste.

### A3. Restos de borrador en 201 páginas (media, texto)
- Hecho: «( FOTO, ENLACE,..)» aparece en 201 páginas, tras la frase del albergue de Simon’s Town.
- Por qué importa: a la gente le parece una web sin terminar, y las IA pueden copiar esa frase tal cual.
- Ya estaba propuesto el 04-12 (plan C). Necesita tu sí.

### A4. La coletilla repetida sigue en 174 títulos (media, texto)
- Hecho: 174 de 206 títulos terminan en «- Casa contenedor - casas containers» o parecido; 53 pasan de 60 caracteres (Google los corta).
- Es la tarea T-14; depende de los 16 meses de Search Console (T-9).

### A5. Contenido repetido: 87 % (alta, texto; sin cambios)
- Hecho (medido hoy, de otra forma que el 04-12): el 87 % del texto de los párrafos está en 10 o más páginas, cambiando solo el nombre de la ciudad. El 04-12 salió 92 % con otra medida: las dos dicen lo mismo.
- Todas las páginas tienen las mismas 3 preguntas frecuentes y los mismos precios.

### A6. Precios: solo en euros, sin fecha ni fuente, también en Argentina y México (alta, texto)
- Hecho: las 205 páginas con precios los dan en euros («un contenedor de 20 pies de segunda mano puede costar desde 800 a 2.000 euros»), también Tucumán, Córdoba o Chihuahua. Ningún precio en dólares o pesos, ninguno con fecha. El único año que aparece es «2022», en una cita de un libro.
- Lo que responden hoy los buscadores (14-12): para «cuánto cuesta una casa container en Argentina 2026» citan [iProfesional](https://www.iprofesional.com/realestate/459655-casas-contenedor-cuanto-cuestan-gastos-julio-2026), [MDZ](https://www.mdzol.com/tendencias/casas-contenedor-argentina-cuanto-salen-junio-y-que-hay-que-mirar-antes-comprar-n1538616) o [Roomix](https://roomix.ai/blog/container-house-argentina-guia-2026), con dólares y fecha de 2026. Para México, [Habitissimo](https://www.habitissimo.com.mx/presupuesto/casa-con-contenedores-maritimos) y [Tanda Casa](https://tandacasa.com/blog/casa-contenedor-precio-construir-2026), en pesos. Para España, [idealista](https://www.idealista.com/news/node/797144), [El Español](https://www.elespanol.com/omicrono/20261117/carlos-constructor-casa-contenedor-cuesta-normal-media-euros/1003744461360_0.html) y [Habitissimo](https://www.habitissimo.es/presupuestos/construir-casa-con-contenedores).
- Inferencia: para que una IA cite esta web en una pregunta de precio, el precio tiene que estar en la moneda del país, con fecha y con fuente. Hoy no hay motivo para elegirla. Es la tarea T-10.

### A7. Fechas viejas (media)
- Hecho: las páginas dicen a Google que se cambiaron por última vez en noviembre de 2023; el mapa del sitio, entre 2023 y 2024.
- No se debe cambiar la fecha sin cambiar el contenido. Cuando se haga T-10 o T-15, la fecha se actualizará sola, y entonces será verdad.

### A8. Nadie sabe quién está detrás (alta, confianza)
- Hecho: los datos para Google de la empresa solo tienen nombre, logo y correo. No hay dirección, teléfono, redes, persona responsable ni página «Quiénes somos». Ninguna página tiene autor. No hay teléfono ni WhatsApp en ninguna página.
- Hecho: buscando «casacontainer.info» (14-12), el buscador no encuentra nada sobre la web. Para las IA, la marca no existe todavía.
- Es la tarea T-11 y necesita tus datos reales.

### A9. Enlaces a otra web del sector (baja, a decidir)
- Hecho: /espana/ y /valencia/ enlazan a casascontenedores.es. En la búsqueda de precios de España, varias webs atribuyen a «Casas Contenedores» el dato de «600-800 €/m²» (inferencia: probablemente es esa web).
- Viene de la web de ahora (no se toca sin tu permiso). Solo es para que lo sepas: si es otra web tuya, conviene decirlo; si es de la competencia, decidir si se mantiene.

### A10. Otros detalles (baja)
- /la-coruna/ solo recibe enlaces desde 5 páginas (las demás ciudades, 35 o más).
- 443 imágenes sin texto alternativo: son los carteles de «catálogo» y «proyecto en PDF» que salen 2-3 veces en cada página. Como son decorativas, está bien así; se podría describir el cartel del catálogo.
- La política de cookies sigue vacía (7 palabras) y se indexa (T-4).
- llms.txt: las descripciones son listas de palabras clave («Casa container Tucumán, Casas contenedores Tucumán, Todo de Construcción…»). Para una IA, una frase normal diciendo qué hay en la página sirve más. Mejora pequeña y opcional; llms.txt no sube posiciones en Google.

---

## 3. AEO (respuestas claras para buscadores con IA)

| Qué se mira | Hoy | Comentario |
|---|---|---|
| Preguntas en los encabezados | 3 a 5 por página (mediana 3) | Son las mismas en todas: «¿Cuánto tiempo se tarda…?», «¿Cuánto dura…?», «¿Cuánto cuesta un contenedor…?» |
| Respuesta directa debajo de cada pregunta | Sí, corta | Bien |
| Respuesta propia de la página | No | Tucumán responde lo mismo que Alicante |
| Precios con moneda local, fecha y fuente | No (A6) | Lo que más pesa para que te citen |
| Datos de la ciudad (permisos, clima, empresas) | No | Los encabezados «Permisos de casa container Tucumán» llevan el mismo texto genérico en todas |

Conclusión AEO: **las respuestas existen y están bien colocadas, pero no son de nadie en particular.** Lo que falta no es formato, sino datos propios.

## 4. GEO (que las IA te reconozcan y te citen)

| Qué se mira | Hoy |
|---|---|
| La marca se reconoce | No: buscar el dominio no devuelve nada sobre la web |
| Quién está detrás | Nada (A8) |
| Afirmaciones con fuente | Casi ninguna; la única cita es un libro de 1995 citado en 2022 |
| Coherencia de datos entre páginas | Sí: los mismos datos en todas (pero en euros) |
| Bing (lo usan ChatGPT y Copilot) | Sin dar de alta; aprobado para la Fase 7 |
| Acceso de los robots de IA | Permitido (robots.txt abierto) |

Conclusión GEO: **la puerta está abierta, pero no hay nada que las IA puedan citar como fuente fiable.** Hace falta: quién eres (A8), precios fechados con fuente (A6) y algo propio por ciudad (T-15).

Limitación: no se ha podido preguntar a ChatGPT, Gemini ni Perplexity directamente. Las búsquedas web de hoy enseñan qué fuentes manejan los buscadores, no qué responde cada asistente.

---

## 5. Las búsquedas grandes («casa container», «casas contenedores»)

Siguen en la posición 40-43 (datos del 04-12; no hay datos nuevos de Search Console). Para estas búsquedas no hay atajos:
1. Que la portada sea la página principal de verdad: un título que nadie más repita (T-14).
2. Que las páginas de ciudad no compitan con ella (A5, T-15).
3. Enlaces y menciones de otras webs (prensa, directorios del sector). Las que salen arriba en Argentina son medios como iProfesional o MDZ: una aparición en prensa con datos propios valdría más que muchos enlaces (hipótesis). Sin Ahrefs o Semrush no se puede medir cuántos enlaces tiene hoy la web (T-18).

Lo cercano (meses, no años): las ciudades de Argentina y México que ya están en las posiciones 7-25 (Tucumán, Chihuahua, Córdoba, Corrientes, Mendoza, Veracruz, La Plata), con precios en su moneda y datos propios.

---

## 6. Antes del cambio de dominio (recordatorio, sin cambios)
- Que Netlify publique (A1).
- Formularios activos y un envío de prueba (T-3).
- Mensaje de privacidad de AdSense (T-2).
- El día del cambio: redirección de netlify.app al dominio, Bing desde Search Console, revisar SPF.
