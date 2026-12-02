# Enlazado interno de casacontainer.info

Fecha: 02-12-2026 · Estado: **análisis en local, sin commit, no he cambiado nada de la web**.

Los datos salen de la web nueva tal como se publicaría (las 211 páginas), con `node scripts/analizar-enlaces.mjs`. El detalle página a página está en `informes/enlazado.json`. Las visitas son de Search Console: 3 meses, del 30-08 al 29-11-2026.

Para entender las tablas:

- **Enlaces de texto**: los que van dentro del contenido de la página. A Google son los que más le dicen.
- **Enlaces de menú**: los del menú de arriba, que se repiten en todas las páginas de un país.
- **Fuerza**: cuánta «importancia» le llega a una página por los enlaces de la propia web. La más fuerte vale 100.

---

## 1. Resumen

**Lo que está bien:**

- No hay ningún enlace roto.
- No hay páginas huérfanas: todas reciben al menos un enlace.
- Todas las páginas están a 1 o 2 clics de la portada: 185 a un clic y 25 a dos.
- La portada recibe enlaces de todas las páginas, y además con buenos textos («casas contenedores», «casa container», «casa contenedor»…).

**El problema principal es que la fuerza va a las páginas que no traen visitas:**

| Grupo | Páginas | Enlaces de texto que recibe cada una (media) | Fuerza media | Clics en 3 meses |
|---|---|---|---|---|
| Bloque común: modelos, precios, catálogo, fotos, permisos… (sale abajo en todas las páginas) | 33 | 207 | 100 | 18 |
| Ciudades y países | 178 | 2,4 | 61 | **126** |

**Las tres páginas que más visitas traen solo reciben 2 enlaces de texto cada una**: uno de la portada y otro de su país.

| Página | Clics | Veces que salió en Google | Posición | Enlaces de texto que recibe |
|---|---|---|---|---|
| /cordoba-argentina/ | 19 | 1.243 | 21 | 2 |
| /tucuman/ | 18 | 2.155 | 9 | 2 |
| /chihuahua/ | 11 | 504 | 7 | 2 |
| /corrientes/ | 6 | 342 | 10 | 2 |
| /mendoza/ | 4 | 126 | 14 | 2 |
| /veracruz/ | 3 | 100 | 10 | 2 |
| /la-plata/ | 1 | 104 | 10 | 2 |

Son justo las páginas que están a punto de entrar en la primera página de Google. Con más enlaces de texto desde páginas parecidas (otras ciudades del mismo país), tendrían el empujón que les falta.

---

## 2. La portada (con cuidado)

| Dato | Valor |
|---|---|
| Páginas que enlazan a la portada desde el texto | 206 de 210 |
| Textos con los que la enlazan | «casas contenedores» (99), «vivienda container» (57), «casa container» (54), «casa contenedor» (52), «casas con contenedores» (22) y unos 45 más parecidos |
| Foto que enlaza a la portada | En 204 páginas |
| Menú y pie | El logo, «Home», «Casa contenedor» y «Casa container», en todas las páginas |
| Enlaces que salen de la portada | 185 páginas distintas (141 desde el texto): es el gran índice de la web |
| Visitas desde Google en 3 meses | **1 clic, 96 veces enseñada, posición 44** |

**Lo que llama la atención:** es la página que más enlaces recibe y con los mejores textos, y aun así Google casi no la enseña. Lo más probable (no se puede confirmar sin los datos de qué página sale en cada búsqueda) es que todas las páginas compiten con ella por lo mismo:

- **Los títulos**: los 211 títulos repiten «Casa contenedor - Casas contenedores» o «Casa container». Para Google, todas las páginas dicen ser «la página de casas contenedor», y no sabe cuál elegir.
- **El texto**: todas las páginas repiten un 92 % del texto, también el de la portada.

**Lo que NO hay que tocar en la portada:**

1. Ninguno de sus 141 enlaces de texto. Es la puerta a todas las ciudades, y por ahí llega Google.
2. Los enlaces del índice («Tabla de contenidos»). Google ya los enseña como accesos directos debajo del resultado.
3. Los enlaces de las demás páginas hacia la portada. Están bien y son variados; no hace falta añadir más.
4. Su dirección (`/`).

**Lo que sí la ayudaría**, de menos a más trabajo:

- Que el menú diga «Inicio» en vez de «Home». Es un cambio de texto.
- Que los títulos de las ciudades empiecen por la ciudad y no repitan el nombre de la portada: «Casa container Tucumán: diseños y precios» en vez de «Casa container Tucumán - Casa contenedor - casas containers». Cambia los títulos, así que necesita tu aprobación. Mejor decidirlo con los 16 meses de Search Console.

---

## 3. Otros hallazgos

| Qué | Cuántos | Gravedad | Arreglo | ¿Cambia texto? |
|---|---|---|---|---|
| Ciudades que solo reciben enlaces del menú, ninguno de texto (casi todas de España) | 67 | Media | Bloque «Otras ciudades» (ver el plan) | Solo un titular nuevo |
| Botones «Haz clic aquí»: a Google no le dicen adónde llevan (la mayoría van a «Empresas») | 451, unos 3 por página | Media | Texto que diga el destino, p. ej. «Ver empresas de construcción» | Sí |
| Foto que enlaza al catálogo sin texto alternativo | 207, una por página | Baja | Texto alternativo «Catálogo de casas contenedor en PDF» | Sí (texto oculto) |
| «Córdoba» lleva a dos páginas distintas: España (/cordoba/) y Argentina (/cordoba-argentina/) | 2 | Baja | Poner «Córdoba (Argentina)» en el enlace de Argentina | Sí |
| En /pergolas/, la tarjeta «Pergolas» lleva a /sanitarios/ (error que ya estaba en la web de ahora) | 1 | Baja | Que no lleve a ningún sitio (es la misma página) | No |
| Enlaces a otra web, casascontenedores.es, desde /espana/ (2) y /valencia/ (1), sin `nofollow` | 3 | Depende | Si esa web es tuya, se dejan; si no, `nofollow` o quitarlos | No |
| Enlaces a aviso legal y privacidad (no se indexan) desde todas las páginas | — | Ninguna | Es lo normal | — |
| Enlaces por página (menú + contenido): mediana de 165 páginas distintas | — | Baja | Es por los menús grandes; no merece la pena tocarlos | — |

---

## 4. Plan

### Sin cambiar textos (solo estructura)

| Qué | Impacto | Esfuerzo | Necesita |
|---|---|---|---|
| **Bloque «Otras ciudades de [país]»** al final de cada página de ciudad: 6 enlaces a ciudades del mismo país, primero las que traen visitas o están cerca de la página 1 (Córdoba, Tucumán, Corrientes, Mendoza, La Plata, Neuquén, Rosario…). Los nombres son los títulos que ya tienen esas páginas | **Alto** | 2–3 horas | Tu sí: añade un titular y enlaces visibles |
| **Migas de pan visibles** arriba («Inicio › Argentina › Tucumán»): cada ciudad enlaza a su país y a la portada, y los países ganan fuerza | Medio | 1 hora | Tu sí: se ve una línea nueva (ahora solo están en los datos para Google) |
| Quitar el enlace equivocado de la tarjeta «Pergolas» | Bajo | 10 min | Tu sí (cambia un enlace del original) |
| Decidir qué hacer con los 3 enlaces a casascontenedores.es | Depende | 10 min | Saber si es tu web |

### Con cambios de texto (necesitan tu aprobación)

| Qué | Impacto | Esfuerzo |
|---|---|---|
| «Haz clic aquí» → un texto que diga adónde lleva | Medio | 30 min (se cambia en todas a la vez) |
| «Home» → «Inicio» en el menú | Bajo | 5 min |
| Texto alternativo de la foto del catálogo | Bajo | 5 min |
| «Córdoba (Argentina)» en sus enlaces | Bajo | 10 min |
| Títulos de ciudad sin repetir el de la portada | Alto, pero arriesgado | Medio día. Mejor con los 16 meses de Search Console |

**Mi recomendación**: empezar por el bloque «Otras ciudades», que es lo que más empuja a las páginas que ya traen visitas. Las migas de pan y el arreglo de «Pergolas» se pueden hacer a la vez. A la portada no hace falta quitarle ni añadirle enlaces.

---

## 5. Hecho el 02-12-2026 (aprobado: «Sí, hazlo»)

Está en local, sin subir. Las comprobaciones completas y la visual salen a 0.

- **Migas de pan visibles** en todas las páginas: «Inicio › Argentina › Casa container Tucumán». Las ciudades cuelgan ahora de su país, también en los datos para Google.
- **Bloque «Otras ciudades de [país]»** en las 160 páginas de ciudad, con 6 enlaces cada uno: los 3 de más visitas de ese país y los 3 siguientes por orden alfabético.

| Página | Enlaces de texto que recibe: antes | Después |
|---|---|---|
| /cordoba-argentina/ | 2 | 14 |
| /tucuman/ | 2 | 14 |
| /corrientes/ | 2 | 14 |
| /chihuahua/ | 2 | 11 |
| /la-plata/ | 2 | 8 |
| Ciudades que solo recibían enlaces del menú | 67 | 1 |

A la portada no se le ha quitado ni añadido nada: sigue recibiendo enlaces de texto de 210 páginas.
