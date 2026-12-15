# Tareas SEO de casacontainer.info, por prioridad

Fecha: 07-12-2026 · Estado (09-12): **hechas y subidas T-1, T-5, T-6 y T-8**; el resto, propuesta. Cada tarea que cambia textos o direcciones necesita tu sí.

Objetivo: que la web llegue al cambio de dominio sin perder nada y que después gane en las búsquedas que traen presupuestos. **4 críticas, 5 rápidas y 9 de fondo.**

Quién: **Claude** (código y datos), **tú** (cuentas, datos del negocio, aprobaciones).
Esfuerzo: S = menos de 2 h · M = medio día a 2 días · L = más de 2 días. Son estimaciones, no compromisos.

---

## Críticas (antes del cambio de dominio)

### T-1: Subir los arreglos técnicos del 04-12
- Por qué: sin ellos, la copia de netlify.app competiría con el dominio, el icono sería el de Netlify y las direcciones antiguas ?p= irían a la portada.
- Dónde: netlify.toml, src/lib/indexar.ts, src/lib/version.ts, src/layouts/Base.astro, scripts/reglas-netlify.mjs, public/favicon.ico.
- Cambio: ya hecho en local y comprobado (todo a 0, visual a 0).
- Quién: Claude, con tu «súbelo».
- Esfuerzo: S.
- Aceptación: `/favicon.ico` en netlify.app devuelve el icono de la web (4.481 bytes); el HTML enlaza los iconos de 192 y 180 px; los estilos llevan `?v=`.
- Estado: subido el 08-12 (main, f337d8b) y comprobado en netlify.app.
- Comprobar después de subir: `https://casacontainers.netlify.app/?p=1857` debe acabar en /100m2/ (en dos saltos) y `/?p=12` no debe dar un bucle. Si alguna falla, se quitan esas reglas y se deja como antes.

### T-2: Publicar el mensaje de privacidad de Google (AdSense)
- Por qué: en España y la UE, sin ese mensaje, Analytics no mide bien y los anuncios no se personalizan.
- Dónde: AdSense → Privacidad y mensajes.
- Quién: tú (Claude te guía paso a paso).
- Esfuerzo: S.
- Aceptación: el mensaje aparece al abrir la web desde España.
- Comprobar: abrir la portada en una ventana privada; sale el aviso y, al aceptar, Analytics registra la visita.

### T-3: Activar los formularios en Netlify y hacer un envío de prueba
- Por qué: es la única forma de que lleguen presupuestos.
- Dónde: Netlify → Forms → Enable form detection, aviso por correo a casacontainer@casacontainer.info, y volver a publicar.
- Quién: tú; el envío de prueba, con tu permiso.
- Esfuerzo: S.
- Aceptación: Netlify lista los dos formularios; el envío de prueba llega al correo.

### T-4: Dar texto a la política de cookies
- Por qué: la página está vacía (también en WordPress), se indexa en Google y la web usa cookies de Analytics y AdSense.
- Dónde: /politica-de-cookies/.
- Cambio: el texto lo tienes que dar tú (o tu gestor, o el generador del plugin legal). Claude no lo redacta: es un texto legal.
- Quién: tú (texto); Claude (ponerlo).
- Esfuerzo: S cuando haya texto.
- Aceptación: la página tiene el texto legal y una descripción.

---

## Rápidas (menos de un día cada una)

### T-5: Unir las páginas que dicen lo mismo
- Por qué: compiten entre ellas por la misma búsqueda.
- Dónde: /interior/ y /por-dentro/ (385 y 169 impresiones); /gerona/ y /girona/; /orense/ y /ourense/.
- Cambio: dejar una de cada pareja (la que más impresiones tenga en los 16 meses de Search Console) y redirigir la otra con 301 en netlify.toml. Quitarla del mapa y de los menús.
- Quién: Claude, con tu sí.
- Esfuerzo: S.
- Depende de: los 16 meses de Search Console (para elegir cuál se queda) o tu decisión.
- Aceptación: la página quitada da 301 a la que se queda; ningún enlace interno apunta a la quitada; el mapa no la incluye.
- Comprobar: petición a la dirección quitada → 301 en un solo salto.
- Estado (subido a GitHub el 09-12, main, 5c72000): hecho con tu «Sí, empieza». Se quedan /interior/, /gerona/ y /ourense/ (las que más apariciones tenían en los 3 meses de Search Console); /por-dentro/, /girona/ y /orense/ dan 301 (netlify.toml) y salen del mapa y de los menús (cambios-aprobados.json → redirecciones y enlaces_rotos).

### T-6: Corregir los nombres de ciudad mal escritos
- Por qué: nadie busca «Torrejón de arroz» ni «Sardañona del Valles»; esas páginas no tienen ninguna impresión.
- Dónde: título y H1 de /ricon-de-la-victoria/, /torrejon-de-arroz/, /sardanona-del-valles/, /villareal/.
- Cambio: Rincón de la Victoria, Torrejón de Ardoz, Cerdanyola del Vallès, Vila-real. La dirección no se cambia.
- Quién: Claude, con tu sí (es texto).
- Esfuerzo: S.
- Aceptación: el título y el H1 llevan el nombre correcto; la dirección sigue igual.
- Estado (subido a GitHub el 09-12, main, 5c72000): hecho en título, H1, textos, menús y datos para Google, con la forma en castellano que usa el resto de la web: Rincón de la Victoria, Torrejón de Ardoz, Sardañola del Vallés y Villarreal. Las direcciones y los nombres de archivo de las fotos no cambian (cambios-aprobados.json → nombres_corregidos; scripts/textos-aprobados.mjs). El 09-12, con tu «Sí, corrígelos», también el texto que describe la foto principal de esas cuatro páginas (cambios-aprobados.json → textos_de_fotos; subido el 09-12, main, 37c23b5).

### T-7: Medir los presupuestos en Analytics
- Por qué: sin conversión definida no se sabe qué página trae contactos.
- Dónde: GA4 → Administrar → Eventos clave: visita a /gracias/ y a /gracias/catalogo/.
- Quién: tú (Claude te guía).
- Esfuerzo: S.
- Depende de: T-3.
- Aceptación: el envío de prueba aparece como evento clave en GA4.

### T-8: Quitar los ✅ y la errata «contendores» de las descripciones
- Por qué: 208 descripciones llevan ✅ (Google suele quitarlos) y 11 la errata.
- Dónde: descripciones que vienen de Yoast (src/data/seo.json), con el cambio anotado en cambios-aprobados.json.
- Quién: Claude, con tu sí (es texto).
- Esfuerzo: S.
- Aceptación: 0 descripciones con ✅ o «contendores»; el resto del texto igual.
- Estado (subido a GitHub el 09-12, main, 5c72000): hecho (cambios-aprobados.json → descripciones_limpias). El título de /sanitarios/ («contendores») se corrigió aparte el 09-12, con tu «Sí, corrígelos» (cambios-aprobados.json → titulos_limpios; subido el 09-12, main, 37c23b5).
- Además (subido a GitHub el 10-12, main, cb45a4b; Netlify aún no lo ha publicado; elegido por ti: «Erratas en encabezados»): «contendores» → «contenedores» en 29 encabezados de 17 páginas y en su tabla de contenidos (cambios-aprobados.json → encabezados_limpios). El texto de los párrafos sigue con la errata (unas 430 veces): no entraba en lo elegido.

### T-9: Bajar 16 meses de Search Console
- Por qué: decide T-5, T-14 y si hay temporada.
- Dónde: Search Console → Rendimiento → 16 meses → Exportar; y, filtrando la consulta «casa container», la pestaña Páginas.
- Quién: tú.
- Esfuerzo: S.

---

## De fondo (semanas, por orden de valor)

### T-10: Precios por país, con fecha, moneda y fuente
- Por qué: es el grupo transaccional con más demanda y está en la posición 78. Todos los que salen arriba tienen precios fechados en la moneda del país.
- Dónde: /precios/ y las páginas de Argentina y México.
- Cambio: solo cifras de fuentes abiertas que se puedan citar, o tuyas. Si dos fuentes se contradicen, no se pone.
- Quién: Claude prepara las fuentes; tú apruebas el texto.
- Esfuerzo: M por país.
- Aceptación: cada precio lleva moneda, fecha y fuente enlazada; ningún precio sin fuente.

### T-11: Decir quién está detrás
- Por qué: confianza para la gente, para Google y para las IA. Los competidores que salen arriba la muestran.
- Dónde: página «Quiénes somos» y contacto; datos de la empresa en los datos para Google.
- Quién: tú (datos reales); Claude (página).
- Esfuerzo: M cuando haya datos.

### T-12: Comprobar en Google qué quiere cada búsqueda (investigación)
- Pregunta a responder: para «casa contenedor», «casas contenedores precios», «diseños casas contenedores», «planos casas contenedores» y «casa contenedor plegable», ¿Google enseña guías, tiendas o vendedores, en España, Argentina y México?
- Cómo: búsqueda en ventana privada con `&gl=es`, `&gl=ar`, `&gl=mx` (o una herramienta de SERP).
- Quién: tú o Claude con acceso a Google (desde aquí está bloqueado).
- Esfuerzo: S.
- Resultado: tabla búsqueda → tipo de resultados → página nuestra que debería captarla. Decide T-5 (precios/baratas) y T-15.

### T-13: Volúmenes de búsqueda (investigación)
- Pregunta: ¿cuánta gente busca cada grupo, por país y por mes?
- Cómo: Keyword Planner con una campaña mínima activa, o Semrush o Ahrefs.
- Quién: tú (cuenta); Claude (Excel del máster con el CSV).
- Esfuerzo: S.

### T-14: Títulos sin la coletilla repetida
- Por qué: 184 títulos terminan igual y compiten con la portada.
- Dónde: títulos de las páginas temáticas y de ciudad. La portada se queda como está.
- Quién: Claude propone; tú apruebas (es texto).
- Esfuerzo: M.
- Depende de: T-9.
- Aceptación: ningún título salvo el de la portada termina con «Casa contenedor - Casas contenedores»; todos de 60 caracteres o menos.

### T-15: Contenido propio en las ciudades de Latinoamérica que ya funcionan
- Por qué: Tucumán, Chihuahua, Córdoba (Argentina), Corrientes, Mendoza, Veracruz, La Plata están en las posiciones 7-25 con páginas clonadas. Es frágil.
- Cambio: datos de esa ciudad con fuente (normativa municipal, clima y aislamiento, precios locales con fecha, empresas reales). Si no hay datos, la página se queda como está.
- Quién: Claude (fuentes); tú (aprobación).
- Esfuerzo: M por ciudad.

### T-16: Catálogo real
- Por qué: hoy se ofrece y, al pedirlo, se dice que no está disponible.
- Quién: tú (modelos reales); Claude (página y PDF).
- Esfuerzo: M.
- Alternativa: si no hay catálogo, quitar la oferta de descarga (cambio de texto: tu sí).

### T-17: Páginas para temas que Google pide (plegables, segunda mano, en cuotas, llave en mano)
- Depende de: T-12 y T-13.
- Quién: Claude con tu sí.
- Esfuerzo: M por página.

### T-18: Enlaces de otras webs
- Depende de: T-5, T-10, T-14 y T-15 (primero el on-page).
- Cómo: método de los 5 pasos del máster; necesita Ahrefs o Semrush.
- Quién: tú (presupuesto y decisión).

---

## Qué no hacer ahora
- Conseguir enlaces antes de unir las páginas que compiten y de mejorar precios y ciudades.
- Crear más páginas de ciudad clonadas.
- Perseguir las búsquedas «container + ciudad» o «casetas de obra»: son de otro negocio.
