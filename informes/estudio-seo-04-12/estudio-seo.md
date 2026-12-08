# Estudio SEO, AEO y GEO de casacontainer.info

Fecha: 04-12-2026 · Estado: **análisis en local, sin cambios en la web**. Nada de lo que se propone aquí está hecho todavía: cada punto necesita tu sí.

Se han usado todas las skills de SEO disponibles. Las 27 capacidades de la suite seo-aeo-geo-ultimate se revisaron una por una (tabla al final), y además se aplicaron search-console-data-review y technical-seo-code-audit de seo-audit, y la metodología del máster BIGSEO (seo-master).

Detalle:
- [search-console.md](search-console.md): datos de Google, con cálculos y umbrales.
- [tecnico.md](tecnico.md): revisión técnica del código y de la copia en netlify.app.
- [contenido-aeo-geo.md](contenido-aeo-geo.md): páginas, textos, respuestas para IA y entidad.
- Enlazado interno: informes/enlazado-interno.md (02-12, ya aplicado).

---

## 1. En cinco frases

1. La web casi no se ve en Google: **142 clics y 18.576 impresiones en 3 meses** (30-08 a 29-11-2026), posición media 59.
2. **Son dos webs en una.** Latinoamérica trae el 77 % de los clics con posición media 29, y Argentina sola está en posición 12,8. España pone el 56 % de las impresiones pero solo 24 clics, en posición 72.
3. **Las 178 páginas de ciudad son la misma página con otro nombre** (92 % de texto repetido, precios en euros también en Argentina y México). Compiten entre ellas y con la portada, y Google no tiene motivo para preferir ninguna.
4. **La parte técnica de la web nueva está bien.** Hay cuatro cosas que dejar listas antes del cambio de dominio: la copia de netlify.app, el mensaje de privacidad de AdSense, el icono de la pestaña y la caché de estilos.
5. **Para buscadores con IA (ChatGPT, Gemini…) falta lo básico de confianza**: quién está detrás, fecha y fuente de los precios. Las respuestas ya existen, pero son las mismas 14 en 178 páginas.

## 2. Lo que dicen los datos

| Dato | Valor | Lo que significa |
|---|---|---|
| Clics / impresiones (92 días) | 142 / 18.576 · CTR 0,76 % | Muy poca visibilidad |
| Argentina | 61 clics · posición 12,8 | Lo que mejor funciona |
| México | 26 clics · posición 39,6 | Segundo mercado |
| España | 24 clics de 10.426 impresiones · posición 72,1 | Se enseña mucho, pero muy abajo |
| «casa container» / «casa contenedor» / «casas contenedores» | posiciones 43 / 40 / 41 | Las búsquedas grandes, en la página 4–5 de Google |
| Portada | 89 impresiones · posición 43,8 | Google enseña otras páginas para las búsquedas grandes (inferencia) |
| Páginas con impresiones y 0 clics | 128 de 190 | |
| Páginas sin ninguna impresión | 19 (17 ciudades de España, /montevideo/, cookies) | |
| «container + ciudad» sin «casa» | 5.513 impresiones · 1 clic | Probablemente gente que busca contenedores marítimos, no casas (hipótesis) |
| Tendencia | −23 % en clics entre el primer y el último mes | Con tan pocos clics, no se distingue del azar |

Consultas cercanas a la primera página: casi ninguna. Con un filtro amplio (posición 4–20) salen 15 consultas, que suman solo 293 impresiones; la mejor es «contenedores habitables» (posición 11). **No hay victorias rápidas en los datos.** Lo que hay que mejorar es la calidad de las páginas.

## 3. Los cinco problemas que más pesan

| # | Problema | Gravedad | ¿Cambia textos? |
|---|---|---|---|
| 1 | Páginas de ciudad idénticas (178, 92 % repetido) | Alta | Sí |
| 2 | La copia de netlify.app será indexable al encender Google si no se redirige al dominio | Alta (el día del cambio) | No |
| 3 | No se ve quién está detrás ni se puede contactar con nadie | Alta | Sí (datos tuyos) |
| 4 | Precios en euros, sin fecha ni fuente, también en Argentina y México | Alta | Sí |
| 5 | Mensaje de privacidad de AdSense sin publicar: en España, Analytics y anuncios quedarían en «denegado» | Alta (el día del cambio) | No |

## 4. Plan de acción

### A. Antes del cambio de dominio (técnico, sin tocar textos; lo hago yo con tu sí)

| Acción | Por qué | Esfuerzo |
|---|---|---|
| Activar la redirección de casacontainers.netlify.app al dominio (ya está preparada, falta poner el nombre real) y bloquear las vistas previas de Netlify | Que Google no vea dos copias de la web | 15 min, el mismo día del cambio |
| Poner tu icono como icono de la pestaña (hoy sale el de Netlify en la copia) | Es lo que se ve junto a tu web en los resultados de Google | 10 min |
| Que los estilos cambien de nombre al retocarlos (o caché más corta) | Si no, los visitantes habituales verían el diseño viejo hasta 7 días | 30 min |
| Recuperar las direcciones antiguas tipo `?p=123` de WordPress | Hoy llevan a su página; en la web nueva van a la portada. Opcional | 1 hora |

### B. Cosas que solo puedes hacer tú

| Acción | Por qué |
|---|---|
| Publicar el mensaje de privacidad en AdSense (Privacidad y mensajes) antes del cambio | Sin él, en España no se miden visitas ni se ponen anuncios personalizados |
| Activar los formularios y el aviso por correo en Netlify | Pendiente de la Fase 5 |
| Darme los datos de quién está detrás: titular, país, teléfono o WhatsApp, qué hacéis exactamente | Confianza para Google y para las IA; hoy no hay nada |
| Bajar 16 meses de Search Console, y la vista «consulta → páginas» de «casa container» | Para decidir títulos y saber qué página compite con la portada |

### C. Con tu aprobación (cambian textos)

| Acción | Impacto | Esfuerzo |
|---|---|---|
| Quitar los restos de borrador «( FOTO, ENLACE,..)» y «enlace» de las 211 páginas | Medio | 15 min (todas a la vez) |
| Descripciones sin ✅ y sin la errata «contendores» | Bajo-medio | 30 min |
| Página «Quiénes somos» y contacto, con tus datos reales | Alto | 1–2 h, cuando me des los datos |
| Precios con fecha, fuente y moneda local en las páginas de Argentina y México, solo con fuentes abiertas que se puedan citar | Alto | Medio día por país |

### D. Estrategia (semanas, después del lanzamiento)

1. **Empezar por donde ya funciona: Argentina y México.** Dar a las 5–10 páginas de ciudad que más traen (Córdoba, Tucumán, Corrientes, Mendoza, Chihuahua, Veracruz…) algo propio de esa ciudad, siempre con fuente: normativa o permisos del municipio, clima y aislamiento, precios locales con fecha, empresas reales. Una ciudad de la que no haya datos se queda como está.
2. **Las ciudades de España sin impresiones** (17): decidir con los 16 meses de datos si se mejoran o se dejan. Nunca borrarlas sin redirigirlas.
3. **Las búsquedas grandes** («casa container», «casas contenedores») necesitan que la portada sea claramente la página principal: un título propio que no repitan las demás páginas, y enlaces externos de calidad (prensa, directorios del sector). Es lo más difícil y lo más lento.
4. **Bing** (ChatGPT y Copilot buscan con Bing): darlo de alta el día del lanzamiento importando desde Search Console (ya aprobado).
5. **Medir**: repetir la exportación de Search Console a las 4, 8 y 12 semanas del cambio y compararla con esta.

## 5. Las 27 capacidades revisadas

| Estado | Cuáles |
|---|---|
| Hechas (19) | Coordinación, búsqueda de palabras clave, datos de Search Console, auditoría general, página, técnico, contenido, datos estructurados, imágenes, mapa del sitio, idiomas y países (hreflang: no procede), enlazado, respuestas para IA (AEO, provisional), entidad y fuentes (GEO, provisional), vídeo, asistentes y formularios, páginas en serie, plan, plan de acciones |
| Bloqueadas (3) | Investigación en buscadores de IA y su seguimiento (no hay acceso a ChatGPT, Gemini ni Perplexity); enlaces externos (Ahrefs no está autorizado y Bing Webmaster aún no existe) |
| No aplican (4) | Tienda, negocio local con ficha, noticias, páginas de comparación con competidores |
| Aplazada (1) | Hacer los cambios: esta tarea era solo de análisis |

## 6. Limitaciones

- Sin acceso a asistentes de IA: no se ha medido si te mencionan o te citan.
- Sin volúmenes de búsqueda (Keyword Planner, Semrush o Ahrefs): las prioridades salen de las impresiones.
- Search Console no da la relación consulta → página: la competencia entre páginas se deduce, no se mide.
- Las comparaciones con otras webs se hicieron el 04-12-2026 con un buscador de EE. UU., no con Google España, Argentina ni México.
- Hay dos cosas que solo se pueden comprobar el día del cambio: que `www` redirija y que el dominio funcione en Netlify.
