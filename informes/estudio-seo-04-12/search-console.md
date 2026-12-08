# Search Console — estudio SEO de casacontainer.info

Carril: **Search Console y palabras clave**. Datos: búsqueda web, 3 meses (2026-08-30 a 2026-11-29, 92 días). Solo lectura: no se ha tocado el proyecto. Los números salen de `origen/sc/*.csv` y se han calculado con scripts; `search-console.json` guarda las tablas. Decimales con coma; CTR a 2 decimales y posición a 1 (redondeos).

## Resumen en diez líneas

1. **La web casi no se ve: 142 clics y 18.576 impresiones en 92 días** (CTR 0,76 % = 142/18.576; posición media 59,2). Hubo clics en 70 de los 92 días.
2. **Son dos webs en una.** Latinoamérica da 109 clics (77 %) con el 30 % de las impresiones y posición 28,7. España tiene el 56 % de las impresiones (10.426) pero solo 24 clics (17 %), CTR 0,23 % y posición 72,1. Argentina sola: 61 clics (43 %), posición 12,8.
3. **Tendencia**: clics 47 → 59 → 36 (primeros 30 días / centro / últimos 30). Último frente a primero: -23,4 % de clics, -5,5 % de impresiones, posición 62,3 → 55,3. Con tan pocos clics no se distingue del azar (z = -1,21).
4. **Distancia de golpeo casi vacía**: con el filtro estándar (posición 8–20 y ≥100 impresiones) hay **0 consultas**. Relajando a posición 4–20 y ≥10 impresiones salen 15, que suman solo 293 impresiones. Lo mejor: «contenedores habitables» (pos. 11,0; 2 clics), «container habitables» (12,0) y «casas con contenedores» (16,5).
5. **Cabecera**: las consultas genéricas sin lugar suman 3.480 impresiones (posición 43,9); «casa container» está en 43,2, «casa contenedor» en 40,4, «casas contenedores» en 41,2. La portada solo tiene 89 impresiones (posición 43,8): **la portada no es, o casi nunca, la página que Google enseña para esas búsquedas**. Hay que averiguar qué URL las sirve (apartado E).
6. **Las ciudades de España juegan en otra liga**: 115 páginas con impresiones, mediana de posición 78,8 y 27 clics en total. Las de Latinoamérica (42 con impresiones): mediana 25,0 y 99 clics.
7. **Intención dudosa**: «container + ciudad» sin «casa» son 5.513 impresiones (35 % de la tabla de consultas; 5.211 de ellas con ciudades españolas) con 1 clic; con «casetas de obra / marítimos / alquiler» (5.590 impresiones, CTR 0,02 %) parte de esa demanda parece buscar contenedor marítimo, no casa (hipótesis: no se han mirado los resultados).
8. **Páginas**: 190 de 214 recibieron impresiones y solo 62 algún clic; 128 tienen impresiones y 0 clics (12.231 impresiones, 60,3 % de las impresiones por página). 19 páginas activas no tuvieron ninguna impresión (casi todas ciudades pequeñas de España).
9. **Canibalización: no se puede medir** (no hay tabla consulta×página). Indicios: (a) la suma de impresiones por página sin anclas (20.283) supera en un 9,2 % las de la propiedad (18.576), señal de que a veces salen varias URLs del sitio en la misma búsqueda; (b) Córdoba tiene dos páginas (/cordoba/ pos. 79 y /cordoba-argentina/ pos. 25); (c) las consultas de cabecera no las lleva la portada. Dentro de cada ciudad, en cambio, las variantes caen en una sola página.
10. **No bloquea la migración**: no hay motivo en los datos para cambiar URLs ni textos. Sirven de línea base: repetir esta exportación a las 4, 8 y 12 semanas del cambio de servidor, y confirmar en Search Console (filtro por consulta → pestaña Páginas) qué URL sirve las consultas de cabecera.

## 1. Datos, método y umbrales

| Archivo | Contenido | SHA-256 (16 primeros) |
|---|---|---|
| Consultas.csv | Top 1.000 consultas | `8773b4a1c8c4113d` |
| Páginas.csv | Páginas (con sufijos #ancla): 444 filas → 190 URLs | `1f50cfdf1a5c4c67` |
| Países.csv | 70 países | `f1d0412e6c275bd2` |
| Dispositivos.csv | 3 dispositivos | `47001a3c16d9321e` |
| Gráfico.csv | 92 días | `5231186a67417e81` |

**Cómo se han tratado los datos**

- CTR = clics / impresiones, recalculado. Posición de varias filas = media ponderada por impresiones (un promedio, no un puesto fijo).
- Páginas: las filas con `#ancla` (enlaces «ir a…» que Google muestra bajo el resultado) se suman a su URL para los totales, como se pidió, pero **para posición y CTR de una página se usa solo la fila sin ancla**: las anclas añaden impresiones con 0 clics y falsean el CTR. Ejemplo /tucuman/: fila principal 490 impresiones, 18 clics, 3,67 %, pos. 10,3; con sus 9 anclas serían 2.155 impresiones y 0,84 %. Filas con ancla: 253 de 444; impresiones solo en anclas: 3.586; impresiones en filas sin ancla: 20.283. Hay además una fila `http://` de la portada (2 impresiones).
- Cobertura de la tabla de consultas: 15.743 de 18.576 impresiones (84,7 %) pero **solo 33 de 142 clics (23,2 %)**. Los otros 109 clics vienen de consultas anónimas o de fuera del top 1.000.
- Umbrales (heurísticos, de la guía `search-console-data-review`): distancia de golpeo = posición 8–20 y ≥100 impresiones; CTR atípico = ≥200 impresiones y CTR < ½ de la mediana de su banda (1–3, 3–7, 7–10, 10–20), o comparación directa con pares: CTR pares = Σclics pares / Σimpresiones pares, recorte relativo = 1 − CTR fila / CTR pares; canibalización = ≥50 impresiones y ≥2 URLs con ≥20 % de los clics (necesita consulta×página). Si el umbral estándar no deja filas se dice y se muestra una versión relajada con sus parámetros.
- La «página dueña» de una consulta se **infiere por la URL** (ciudad o tema que aparece en la consulta; si no hay, la portada). Es una hipótesis, no un dato de Search Console.

**Anomalías de Google**: la lista de la guía (comprobada el 2026-10-08) recoge un error de impresiones del 2025-05-13 al 2026-04-27; este periodo empieza después, así que impresiones y posición son comparables entre sí. La lista no cubre del 2026-10-08 al 2026-11-29 y no se ha consultado la página de Google (no se pidió): esa cobertura queda sin resolver. Contexto con fecha: la actualización antispam de septiembre de 2026 se desplegó del 24-09 al 08-10, dentro del periodo (correlación, no prueba).

## A. Línea base

### Totales

| Medida | Valor | Cálculo |
|---|---|---|
| Clics | 142 | suma de Gráfico.csv (= Países = Dispositivos) |
| Impresiones | 18.576 | ídem |
| CTR | 0,76 % | 142 / 18.576 |
| Posición media | 59,2 | ponderada por impresiones, 92 días |
| Días con al menos 1 clic | 70 de 92 | filas de Gráfico.csv con clics > 0 |
| Media diaria | 1,54 clics · 202 impresiones | totales / 92 |


### Por país (15 primeros por impresiones)

| País | Clics | Impresiones | CTR | Posición | % clics | % impresiones |
|---|---|---|---|---|---|---|
| España | 24 | 10.426 | 0,23 % | 72,1 | 17 % | 56 % |
| Argentina | 61 | 1.971 | 3,09 % | 12,8 | 43 % | 11 % |
| México | 26 | 1.427 | 1,82 % | 39,6 | 18 % | 8 % |
| Francia | 1 | 868 | 0,12 % | 68,0 | 1 % | 5 % |
| Reino Unido | 1 | 494 | 0,20 % | 79,8 | 1 % | 3 % |
| Alemania | 0 | 466 | 0,00 % | 75,9 | 0 % | 3 % |
| Bélgica | 0 | 459 | 0,00 % | 76,8 | 0 % | 2 % |
| Colombia | 2 | 426 | 0,47 % | 53,5 | 1 % | 2 % |
| Ecuador | 1 | 373 | 0,27 % | 31,9 | 1 % | 2 % |
| Panamá | 3 | 313 | 0,96 % | 23,7 | 2 % | 2 % |
| Costa Rica | 2 | 231 | 0,87 % | 44,2 | 1 % | 1 % |
| Uruguay | 3 | 229 | 1,31 % | 24,1 | 2 % | 1 % |
| Chile | 2 | 228 | 0,88 % | 51,9 | 1 % | 1 % |
| Estados Unidos | 2 | 180 | 1,11 % | 66,9 | 1 % | 1 % |
| Venezuela | 0 | 100 | 0,00 % | 18,4 | 0 % | 1 % |


Agrupado (Latinoamérica = Argentina, México, Paraguay, Panamá, Uruguay, Colombia, Costa Rica, Chile, Bolivia, Perú, Ecuador, Venezuela, Guatemala y otros países hispanos de la tabla):

| Grupo | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|
| España | 24 | 10.426 | 0,23 % | 72,1 |
| Latinoamérica (lista) | 109 | 5.526 | 1,97 % | 28,7 |
| Resto | 9 | 2.624 | 0,34 % | 71,9 |


Lectura: España aporta el 56,1 % de las impresiones con posición 72,1 y CTR 0,23 % (el 12 % del CTR latinoamericano). Argentina combina posición 12,8 y CTR 3,09 %. El resto del mundo (Francia, Reino Unido, EE. UU., Rusia, India…) son 2.624 impresiones sin interés comercial claro (posición 71,9).

### Por dispositivo

| Dispositivo | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|
| Móviles | 97 | 4.798 | 2,02 % | 31,6 |
| Ordenador | 41 | 13.707 | 0,30 % | 68,8 |
| Tablet | 4 | 71 | 5,63 % | 63,9 |


Lectura: ordenador tiene el 74 % de las impresiones (13.707/18.576) con posición 68,8; móvil el 26 % con posición 31,6 y 97 clics (68 %). Encaja con el reparto por país (España, muchas impresiones lejos), pero **no hay tabla país×dispositivo**, así que no se puede afirmar.

### Tendencia (primeros 30 días, centro, últimos 30 días)

| Tramo | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|
| Primeros 30 días (2026-08-30 a 2026-09-28) | 47 | 6.377 | 0,74 % | 62,3 |
| Centro, 32 días (2026-09-29 a 2026-10-30) | 59 | 6.175 | 0,96 % | 59,8 |
| Últimos 30 días (2026-10-31 a 2026-11-29) | 36 | 6.024 | 0,60 % | 55,3 |


- Clics: 47 → 36 = **-23,4 %** = (36−47)/47. Contraste de Poisson simple: z = (36−47)/√(36+47) = -1,21 (|z| < 1,96: no significativo). El tramo central (59 clics) incluye el despliegue antispam de Google (24-09 a 08-10), pero con estos números no se puede atribuir nada.
- Impresiones: 6.377 → 6.024 = -5,5 %. Posición 62,3 → 55,3: la media mejora 7 puestos, pero con una mezcla de consultas cambiante no demuestra mejoras concretas.
- Semana a semana (la última «semana» tiene 1 día):

| Desde | Hasta | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|---|
| 2026-08-30 | 2026-09-05 | 9 | 2.102 | 0,43 % | 68,3 |
| 2026-09-06 | 2026-09-12 | 8 | 2.156 | 0,37 % | 70,0 |
| 2026-09-13 | 2026-09-19 | 9 | 979 | 0,92 % | 57,1 |
| 2026-09-20 | 2026-09-26 | 19 | 886 | 2,14 % | 46,2 |
| 2026-09-27 | 2026-10-03 | 13 | 1.153 | 1,13 % | 44,0 |
| 2026-10-04 | 2026-10-10 | 17 | 1.452 | 1,17 % | 63,4 |
| 2026-10-11 | 2026-10-17 | 8 | 1.265 | 0,63 % | 58,1 |
| 2026-10-18 | 2026-10-24 | 12 | 1.836 | 0,65 % | 65,4 |
| 2026-10-25 | 2026-10-31 | 11 | 784 | 1,40 % | 53,9 |
| 2026-11-01 | 2026-11-07 | 8 | 800 | 1,00 % | 59,1 |
| 2026-11-08 | 2026-11-14 | 6 | 733 | 0,82 % | 51,4 |
| 2026-11-15 | 2026-11-21 | 10 | 1.874 | 0,53 % | 51,3 |
| 2026-11-22 | 2026-11-28 | 11 | 2.200 | 0,50 % | 58,4 |
| 2026-11-29 | 2026-11-29 | 1 | 356 | 0,28 % | 56,4 |


## B. Consultas en «distancia de golpeo»

**Filtro estándar** (posición 8,0–20,0 y ≥100 impresiones): **0 consultas**. Hay 154 consultas con posición 8–20, pero ninguna llega a 100 impresiones (la mayor, «casa container la plata», tiene 60). El sitio es pequeño: 100 impresiones en 3 meses ≈ 1 al día.

**Versión relajada (parámetros propios)**: posición 4,0–20,0 y ≥10 impresiones, ordenada por impresiones. Son 15 consultas (293 impresiones en total); ninguna cumple el estándar. «Pos. página» = posición de la URL probable (fila sin ancla).

| Consulta | Pos. | Impr. | Clics | CTR | Página probable | Pos. página | Comentario |
|---|---|---|---|---|---|---|---|
| casa container la plata | 10,9 | 60 | 0 | 0,0 % | /la-plata/ | 9,9 |  |
| casas con contenedores | 16,5 | 41 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| contenedores habitables | 11,0 | 36 | 2 | 5,6 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| container habitables | 12,0 | 26 | 1 | 3,9 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| contenedor para casa | 10,1 | 13 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| contenedores en córdoba precios | 13,0 | 13 | 0 | 0,0 % | /cordoba/ | 79,0 | Córdoba ambigua: /cordoba/ o /cordoba-argentina/ |
| casas contenedor | 14,3 | 13 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| container tucuman | 15,5 | 13 | 0 | 0,0 % | /tucuman/ | 10,3 |  |
| containers mendoza | 17,2 | 13 | 0 | 0,0 % | /mendoza/ | 14,6 |  |
| contenedor habitable | 9,8 | 12 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| casas con contenedores maritimos | 13,5 | 12 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| comprar casa contenedor | 18,9 | 11 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |
| contenedores habitables en córdoba | 11,2 | 10 | 0 | 0,0 % | /cordoba/ | 79,0 | Córdoba ambigua: /cordoba/ o /cordoba-argentina/ |
| casas contenedores precios y modelos | 15,0 | 10 | 0 | 0,0 % | /precios/ | 85,2 |  |
| container habitacional | 15,9 | 10 | 0 | 0,0 % | / | 42,9 | Portada: su posición es 43,8; revisar qué URL sale |


Cerca del filtro (posición 20–30 y ≥30 impresiones): «casa de contenedores» (pos. 21,3; 83 impresiones; 1 clic) y «casas container» (26,1; 32 impresiones).

**Lectura**: son pocas impresiones. Los términos con «habitable(s)/habitacional» (7 consultas, 94 impresiones, posición media 11,5, 5 clics, CTR 5,3 %) son los que mejor rinden entre las genéricas. El resto de consultas de golpeo son sobre todo de ciudades latinoamericanas (La Plata, Tucumán, Mendoza) más Córdoba.

### Páginas en distancia de golpeo (nivel página, aparte de las consultas)

Páginas con posición 8–20 (fila sin ancla) y ≥40 impresiones (umbral propio; a nivel página el volumen también es pequeño):

| Página | Pos. | Impr. | Clics | CTR |
|---|---|---|---|---|
| /tucuman/ | 10,3 | 490 | 18 | 3,67 % |
| /20-pies/ | 11,7 | 105 | 3 | 2,86 % |
| /la-plata/ | 9,9 | 104 | 1 | 0,96 % |
| /venezuela/ | 18,6 | 97 | 0 | 0,00 % |
| /corrientes/ | 8,2 | 93 | 6 | 6,45 % |
| /mendoza/ | 14,6 | 89 | 4 | 4,49 % |
| /neuquen/ | 9,0 | 73 | 0 | 0,00 % |
| /salta/ | 17,9 | 67 | 0 | 0,00 % |
| /entre-rios/ | 11,8 | 61 | 1 | 1,64 % |
| /mar-del-plata/ | 14,2 | 55 | 2 | 3,64 % |
| /casa-con-4-contenedores/ | 8,5 | 50 | 1 | 2,00 % |
| /santa-fe/ | 17,4 | 49 | 0 | 0,00 % |
| /rosario/ | 10,9 | 45 | 1 | 2,22 % |
| /veracruz/ | 11,7 | 44 | 3 | 6,82 % |


A defender (posición <8): /chihuahua/ (6,1; 163 impresiones; 11 clics) y /casa-con-4-contenedores/ (8,5; 50 impresiones; 1 clic).

## C. Valores atípicos de CTR

**Cribado estándar** (≥200 impresiones y CTR < ½ de la mediana de su banda 1–3 / 3–7 / 7–10 / 10–20): ninguna consulta con posición ≤20 llega a 200 impresiones, así que **no se puede marcar ninguna fila** (las 4 bandas están vacías). Se enseña la comparación directa con pares.

**CTR agregado por banda de posición** (todas las consultas de la tabla; los «pares»):

| Banda de posición | Consultas | Clics | Impresiones | CTR |
|---|---|---|---|---|
| 0-3 | 48 | 0 | 63 | 0,00 % |
| 3-7 | 29 | 2 | 67 | 2,99 % |
| 7-10 | 48 | 2 | 111 | 1,80 % |
| 10-20 | 110 | 12 | 534 | 2,25 % |
| 20-30 | 63 | 6 | 415 | 1,45 % |
| 30-50 | 157 | 10 | 2289 | 0,44 % |
| 50-70 | 208 | 1 | 4017 | 0,02 % |
| 70-1000 | 337 | 0 | 8247 | 0,00 % |


Consultas con posición ≤30 y ≥30 impresiones frente a sus pares (CTR de los demás en la misma banda, sin la propia fila). Es descriptivo, no un veredicto: en todos los casos se esperaban 1,5 clics o menos.

| Consulta | Pos. | Impr. | Clics | CTR | CTR pares | Clics esperados | Recorte (1−CTR/pares) |
|---|---|---|---|---|---|---|---|
| casa de contenedores | 21,2 | 83 | 1 | 1,20 % | 1,51 % | 1,2 | 0,20 |
| casa container la plata | 10,9 | 60 | 0 | 0,00 % | 2,53 % | 1,5 | 1,00 |
| casas con contenedores | 16,5 | 41 | 0 | 0,00 % | 2,43 % | 1,0 | 1,00 |
| contenedores habitables | 11,0 | 36 | 2 | 5,56 % | 2,01 % | 0,7 | -1,77 |
| casas container | 26,1 | 32 | 0 | 0,00 % | 1,57 % | 0,5 | 1,00 |


«casa container la plata» (60 impresiones, pos. 11,0, 0 clics, se esperaban 1,5) y «casas con contenedores» (41, pos. 16,5, 0 clics, se esperaba 1,0) son la única señal, y con tan pocos clics esperados puede ser azar.

A nivel de página (fila sin ancla; páginas con ≥100 impresiones y posición ≤30; pares = el resto de páginas de la misma banda, sin controlar país ni dispositivo):

| Página | Banda | Pos. | Impr. | Clics | CTR | CTR pares | Clics esperados | Recorte |
|---|---|---|---|---|---|---|---|---|
| /cordoba-argentina/ | 20-30 | 25,0 | 924 | 19 | 2,06 % | 1,60 % | 14,8 | -0,28 |
| /tucuman/ | 10-20 | 10,3 | 490 | 18 | 3,67 % | 2,47 % | 12,1 | -0,49 |
| /panama/ | 20-30 | 25,0 | 323 | 3 | 0,93 % | 1,96 % | 6,3 | 0,53 |
| /guayaquil/ | 20-30 | 22,7 | 220 | 0 | 0,00 % | 2,01 % | 4,4 | 1,00 |
| /chihuahua/ | 3-7 | 6,1 | 163 | 11 | 6,75 % | 5,00 % | 8,2 | -0,35 |
| /40-pies/ | 20-30 | 28,1 | 151 | 4 | 2,65 % | 1,74 % | 2,6 | -0,53 |
| /puebla/ | 20-30 | 21,7 | 136 | 1 | 0,74 % | 1,88 % | 2,6 | 0,61 |
| /20-pies/ | 10-20 | 11,7 | 105 | 3 | 2,86 % | 2,94 % | 3,1 | 0,03 |
| /la-plata/ | 7-10 | 9,9 | 104 | 1 | 0,96 % | 3,31 % | 3,4 | 0,71 |


Por debajo de sus pares: **/guayaquil/** (220 impresiones, pos. 22,7, 0 clics; se esperaban 4,4), **/panama/** (323, pos. 25,0, 3 clics; se esperaban 6,3), **/puebla/** (136, pos. 21,7, 1 clic; 2,6) y **/la-plata/** (104, pos. 9,9, 1 clic; 3,4). Por encima: /chihuahua/, /tucuman/ y /cordoba-argentina/. Un CTR bajo es motivo para mirar la página de resultados (título, descripción, sitelinks, anuncios), no prueba de que el título sea malo. La gran diferencia entre países (España 0,23 % en pos. 72 frente a Argentina 3,09 % en pos. 12,8) es de posición, no de «título».

## D. Familias de consultas

Las 1.000 consultas (15.743 impresiones, 33 clics) se clasifican por tema, región e intención con reglas de texto (no perfectas). La clasificación fila a fila está en `search-console.json` → `_meta.clasificacion_consultas`.

### D1. Por tema

| Familia | Consultas | Clics | Impresiones | CTR | Pos. | Página que debería poseerla | Dueñas inferidas (impresiones) |
|---|---|---|---|---|---|---|---|
| Solo lugar (container/contenedor + ciudad) | 162 | 1 | 5.513 | 0,02 % | 75,1 | La página de cada ciudad | /cordoba/ 508, /alicante/ 502, /las-rozas-de-madrid/ 495 |
| Genérico sin lugar ni tema | 310 | 15 | 3.777 | 0,40 % | 44,7 | Portada `/` | / 3777 |
| Solo lugar (+casa) | 194 | 9 | 2.327 | 0,39 % | 69,5 | La página de cada ciudad | /alicante/ 534, /valencia/ 223, /mexico/ 191 |
| Precio/coste | 133 | 5 | 1.493 | 0,33 % | 75,3 | /precios/ y /baratas/; precio + ciudad → la ciudad | /precios/ 1199, /baratas/ 77, /valencia/ 62 |
| Planos/diseños/modelos | 87 | 1 | 1.232 | 0,08 % | 62,6 | /disenos/, /planos/, /por-dentro/, /catalogo/ | /disenos/ 781, /por-dentro/ 201, /planos/ 193 |
| Otros usos (bar, hotel, oficina...) | 43 | 0 | 713 | 0,00 % | 72,9 | /container-bar/, /container-hotel/, /oficina-container/… | /container-bar/ 591, /container-hotel/ 43, /oficina-container/ 28 |
| Permisos/empresas/proceso | 28 | 0 | 497 | 0,00 % | 68,6 | /permisos/, /empresas-…/, /tiempos-construccion-…/ | /tiempos-construccion-casas-con-contenedores/ 243, /madrid/ 85, /panama/ 84 |
| Fotos | 25 | 0 | 107 | 0,00 % | 53,1 | /fotos/ | /fotos/ 107 |
| Medidas y nº de contenedores | 17 | 2 | 81 | 2,47 % | 49,7 | /20-pies/, /40-pies/, /100m2/, /casa-con-…-contenedores/ | /40-pies/ 32, /100m2/ 21, /20-pies/ 17 |
| Marca (navegacional) | 1 | 0 | 3 | 0,00 % | 59,3 | Portada | / 3 |


Notas: «Genérico» agrupa 310 consultas; 301 son de cabecera real. «Marca» tiene 1 consulta: casi nadie busca «casacontainer» por nombre en estos datos.

### D2. Por región mencionada

| Región | Consultas | Clics | Impresiones | CTR | Pos. |
|---|---|---|---|---|---|
| Sin lugar | 601 | 19 | 7.500 | 0,25 % | 57,2 |
| España | 252 | 2 | 7.321 | 0,03 % | 76,2 |
| LatAm | 147 | 12 | 922 | 1,30 % | 47,8 |


Tema × región (los 12 mayores por impresiones):

| Tema | Región | Consultas | Clics | Impresiones | Pos. |
|---|---|---|---|---|---|
| Solo lugar (container/contenedor + ciudad) | España | 109 | 0 | 5.211 | 76,7 |
| Genérico sin lugar ni tema | Sin lugar | 310 | 15 | 3.777 | 44,7 |
| Solo lugar (+casa) | España | 116 | 0 | 1.831 | 74,4 |
| Precio/coste | Sin lugar | 100 | 1 | 1.276 | 78,1 |
| Planos/diseños/modelos | Sin lugar | 85 | 1 | 1.226 | 62,5 |
| Otros usos (bar, hotel, oficina...) | Sin lugar | 42 | 0 | 712 | 73,0 |
| Solo lugar (+casa) | LatAm | 78 | 9 | 496 | 51,6 |
| Permisos/empresas/proceso | Sin lugar | 21 | 0 | 318 | 67,9 |
| Solo lugar (container/contenedor + ciudad) | LatAm | 53 | 1 | 302 | 46,5 |
| Precio/coste | España | 21 | 2 | 182 | 65,4 |
| Fotos | Sin lugar | 25 | 0 | 107 | 53,1 |
| Permisos/empresas/proceso | España | 4 | 0 | 91 | 99,5 |


### D3. Por intención

| Intención | Consultas | Clics | Impresiones | CTR | Pos. |
|---|---|---|---|---|---|
| Dudosa (contenedor+ciudad: puede ser contenedor marítimo/almacén) | 121 | 1 | 4.517 | 0,02 % | 74,8 |
| Genérica (informacional/comparativa) | 301 | 15 | 4.189 | 0,36 % | 48,9 |
| Local-comercial (casa+lugar) | 192 | 9 | 2.304 | 0,39 % | 69,4 |
| Informacional (ideas/planos/modelos) | 151 | 3 | 1.854 | 0,16 % | 62,4 |
| Comercial | 187 | 5 | 1.803 | 0,28 % | 72,1 |
| Fuera de oferta (contenedor marítimo/obra/alquiler) | 47 | 0 | 1.073 | 0,00 % | 76,4 |
| Navegacional | 1 | 0 | 3 | 0,00 % | 59,3 |


Reglas: *Comercial* = precio/barato/presupuesto/catálogo/empresas/comprar/venta; *Informacional* = planos/diseños/fotos/permisos/medidas/proceso; *Dudosa* = «contenedor o container + ciudad» sin «casa» (puede ser contenedor marítimo, almacén o alquiler); *Fuera de oferta* = casetas de obra, marítimos, shipping, alquiler sin «casa». Esas dos últimas suman 5.590 impresiones (35,5 % de la tabla), posición 75,1 y 1 clic. Mirar los resultados de «container sevilla» o «casetas de obra en málaga» confirmaría qué enseña Google; no se ha hecho.

### D4. Palabra elegida (consultas genéricas)

| Palabra | Consultas | Clics | Impresiones | CTR | Pos. |
|---|---|---|---|---|---|
| container/containers | 99 | 6 | 1.714 | 0,35 % | 55,5 |
| contenedor/contenedores | 162 | 9 | 2.303 | 0,39 % | 44,2 |
| con "casa/casas" | 157 | 8 | 2.885 | 0,28 % | 44,9 |
| habitable(s)/habitacional | 7 | 5 | 94 | 5,32 % | 11,5 |


Las consultas con «contenedor/contenedores» (2.303 impresiones, pos. 44,2) están mejor posicionadas que las de «container/containers» (1.714, pos. 55,5). Los grupos se solapan (una consulta puede llevar «casa» y «container»).

### D5. Ciudades y países: página dueña y rendimiento (20 mayores por impresiones de sus consultas)

| Página | Región | Consultas | Impr. consultas | Clics | Pos. consultas | Impr. página | Clics página | Pos. página |
|---|---|---|---|---|---|---|---|---|
| /alicante/ | España | 12 | 1036 | 0 | 78,0 | 942 | 1 | 78,5 |
| /cordoba/ | España | 16 | 584 | 2 | 58,6 | 370 | 0 | 79,0 |
| /las-rozas-de-madrid/ | España | 5 | 495 | 0 | 66,7 | 509 | 0 | 66,7 |
| /sevilla/ | España | 6 | 447 | 0 | 78,7 | 454 | 0 | 77,9 |
| /malaga/ | España | 5 | 436 | 0 | 76,5 | 427 | 0 | 77,3 |
| /murcia/ | España | 7 | 394 | 0 | 69,5 | 410 | 0 | 69,8 |
| /tenerife/ | España | 12 | 386 | 0 | 75,4 | 329 | 1 | 82,8 |
| /cantabria/ | España | 8 | 365 | 0 | 84,5 | 423 | 1 | 83,0 |
| /cadiz/ | España | 3 | 309 | 0 | 77,2 | 317 | 0 | 77,0 |
| /las-palmas/ | España | 12 | 289 | 0 | 83,8 | 319 | 0 | 68,4 |
| /valencia/ | España | 15 | 287 | 0 | 81,2 | 219 | 1 | 80,2 |
| /almeria/ | España | 2 | 249 | 0 | 78,5 | 258 | 0 | 78,4 |
| /tarragona/ | España | 7 | 245 | 0 | 76,6 | 251 | 1 | 76,1 |
| /madrid/ | España | 12 | 238 | 0 | 93,0 | 246 | 1 | 92,8 |
| /mexico/ | LatAm | 17 | 194 | 0 | 67,3 | 384 | 0 | 70,4 |
| /galicia/ | España | 15 | 176 | 0 | 65,5 | 156 | 0 | 75,0 |
| /canarias/ | España | 13 | 170 | 0 | 77,1 | 246 | 0 | 85,5 |
| /costa-rica/ | LatAm | 13 | 168 | 0 | 52,9 | 225 | 1 | 51,6 |
| /santander/ | España | 1 | 135 | 0 | 80,8 | 193 | 0 | 83,8 |
| /panama/ | LatAm | 9 | 130 | 2 | 35,7 | 323 | 3 | 25,0 |


La mayoría de ciudades españolas están en 65–85 (Alicante: 12 variantes, 1.036 impresiones, 0 clics). Dos desajustes: /cordoba/ (consultas 584 impresiones frente a 370 de página) y /mexico/ (194 frente a 384); ver apartado G.

## E. Cabecera: términos genéricos de gran volumen

«Cabecera» = consultas genéricas sin ciudad, país ni tema (casa container, casas contenedores, casa contenedor…). No hay volumen de búsqueda externo (Keyword Planner, Semrush…): lo que se mide es la **demanda visible en Search Console (impresiones)**, no el volumen real, que será mayor.

| Tramo de posición | Clics | Impresiones | Posición |
|---|---|---|---|
| ≤30 | 8 | 629 | 16,7 |
| 30–50 | 7 | 1.735 | 39,9 |
| 50–70 | 0 | 698 | 58,2 |
| >70 | 0 | 418 | 77,9 |
| Total | 15 | 3.480 | 43,9 |


Principales (≥20 impresiones, posición 30–70):

| Consulta | Posición | Impresiones | Clics | Dueña probable |
|---|---|---|---|---|
| casa container | 43,2 | 242 | 2 | `/` (portada) |
| casa contenedor | 40,4 | 218 | 0 | `/` (portada) |
| casas containers | 48,2 | 172 | 1 | `/` (portada) |
| casas contenedores | 41,2 | 138 | 2 | `/` (portada) |
| casas de contenedores | 39,6 | 106 | 2 | `/` (portada) |
| casa con contenedores | 34,4 | 102 | 0 | `/` (portada) |
| contenedores casas | 35,8 | 94 | 0 | `/` (portada) |
| container casas | 39,1 | 87 | 0 | `/` (portada) |
| casa containers | 51,6 | 80 | 0 | `/` (portada) |
| casas de containers | 55,3 | 80 | 0 | `/` (portada) |
| contenedores casa | 32,2 | 75 | 0 | `/` (portada) |
| contenedores | 31,8 | 70 | 0 | `/` (portada) |
| casa en contenedores | 35,9 | 62 | 0 | `/` (portada) |
| container | 59,2 | 55 | 0 | `/` (portada) |
| casa de container | 55,7 | 42 | 0 | `/` (portada) |
| casa contenedores | 30,5 | 37 | 0 | `/` (portada) |
| casa hecha con contenedores | 54,0 | 36 | 0 | `/` (portada) |
| casa con containers | 63,7 | 35 | 0 | `/` (portada) |
| container casa | 56,2 | 33 | 0 | `/` (portada) |
| casa con container | 66,4 | 28 | 0 | `/` (portada) |
| casas prefabricadas container | 68,5 | 28 | 0 | `/` (portada) |
| contenedores vivienda | 38,2 | 26 | 0 | `/` (portada) |
| containers casas | 50,9 | 25 | 0 | `/` (portada) |
| casa hecho de contenedores | 54,9 | 25 | 0 | `/` (portada) |
| casas en containers | 62,1 | 24 | 0 | `/` (portada) |
| containers | 67,7 | 22 | 0 | `/` (portada) |
| casa en contenedor | 60,8 | 21 | 0 | `/` (portada) |
| casas de container | 48,0 | 20 | 0 | `/` (portada) |
| container house | 65,3 | 20 | 0 | `/` (portada) |
| casa en containers | 66,7 | 20 | 0 | `/` (portada) |


Esa tabla suma 2.023 impresiones, 7 clics y posición 45,1. Las 8 consultas más fuertes (casa container, casa contenedor, casas containers, casas contenedores, casas de contenedores, casa con contenedores, contenedores casas, container casas) suman 1.159 impresiones, 7 clics y posición 41,1. Cerca de la primera página: «casas con contenedores» (16,5), «casa de contenedores» (21,3), «casas container» (26,1), «casa contenedores» (30,5).

**¿Quién las sirve? La portada, casi nunca.** La portada tiene 89 impresiones (https; 91 con la versión http), posición 43,8 y 1 clic. Las consultas genéricas suman 3.480 impresiones, y esa tabla solo trae las 1.000 mayores, así que es un mínimo. Si la portada fuese la única dueña tendría al menos ese número; tiene 89. Conclusión: **Google enseña otras URLs del sitio, o ninguna, para esas búsquedas.** Candidatas por posición parecida en la tabla de páginas: /interior/ (385 impresiones, pos. 39,4), /fotos/ (204, 48,2), /planos/ (288, 53,8), /container/ (517, 62,6), /casa-en-un-contenedor/ (327, 68,0). **Es una inferencia: se confirma en Search Console filtrando por la consulta «casa container» y mirando la pestaña Páginas.**

Decisión de liderazgo: la cabecera es el objetivo grande y no se descarta por dificultad (posición 40 es lejos, pero no es cero visibilidad). Pistas separadas de la distancia de golpeo:

| Pista | Familia → dueña probable | Estado medido | Siguiente medida |
|---|---|---|---|
| Cercana (pos. ≤22) | «casas con contenedores», «casa de contenedores» (+ «habitables») → portada | 4 consultas genéricas, 186 impresiones, 4 clics | Confirmar qué URL rankea y revisar si esa URL tiene la variante exacta en título y H1 (sin tocar contenido sin permiso) |
| Cabecera 30–50 | casa container, casa contenedor, casas contenedores, casas de contenedores, casas containers → portada | 1.735 impresiones, pos. 39,9, 7 clics | Elegir una URL dueña (portada) y comprobar que las ciudades enlazan con ese texto; medir cada mes |
| Cabecera 50–70 | casa containers, casas de containers, container, casa de container… | 698 impresiones, pos. 58,2, 0 clics | Variantes léxicas: no son páginas nuevas |
| Cabecera >70 | contenedores marítimos casa, casa tipo contenedor… | 418 impresiones, 0 clics | Sin acción ahora |


Orden de magnitud (no previsión): con el CTR agregado de la banda 10–20 de esta propia web (2,25 %; apartado C), las 2.023 impresiones de la tabla darían ≈ 46 clics en 3 meses si todas estuviesen en esa banda; hoy dan 7. Las impresiones cambiarían al subir y no hay volumen externo para contrastarlo.

## F. Páginas

| Grupo | Páginas en seo.json | Con impresiones | Clics | Impresiones (sin anclas) | Posición |
|---|---|---|---|---|---|
| España | 132 | 115 | 27 | 8.787 | 74,3 |
| LatAm | 43 | 42 | 99 | 5.829 | 35,7 |
| Tema/portada | 34 | 33 | 18 | 5.667 | 61,8 |


Total: 214 claves en `seo.json` (incluye `index` = portada; cinco no cuentan: aviso legal y privacidad, que son `noindex`, y elda, siero y san-bartolome-de-tirajana, que son 301). Páginas con impresiones: 190. Con clics: 62 (coincide con el dato del proyecto). Activas sin impresiones: 19. La columna «Páginas en seo.json» excluye esas cinco.

### Las 20 primeras por clics

| Página | Grupo | Clics | Impr. (fila sin ancla) | CTR | Pos. | Impr. en anclas |
|---|---|---|---|---|---|---|
| /cordoba-argentina/ | LatAm | 19 | 924 | 2,06 % | 25,0 | 319 |
| /tucuman/ | LatAm | 18 | 490 | 3,67 % | 10,3 | 1665 |
| /chihuahua/ | LatAm | 11 | 163 | 6,75 % | 6,1 | 341 |
| /argentina/ | LatAm | 6 | 100 | 6,00 % | 51,5 | 0 |
| /corrientes/ | LatAm | 6 | 93 | 6,45 % | 8,2 | 249 |
| /paraguay/ | LatAm | 6 | 73 | 8,22 % | 32,2 | 0 |
| /40-pies/ | Tema/portada | 4 | 151 | 2,65 % | 28,1 | 0 |
| /mendoza/ | LatAm | 4 | 89 | 4,49 % | 14,6 | 37 |
| /panama/ | LatAm | 3 | 323 | 0,93 % | 25,0 | 47 |
| /proyecto-casa-contenedor/ | Tema/portada | 3 | 262 | 1,15 % | 69,0 | 0 |
| /20-pies/ | Tema/portada | 3 | 105 | 2,86 % | 11,7 | 0 |
| /veracruz/ | LatAm | 3 | 44 | 6,82 % | 11,7 | 56 |
| /container-hotel/ | Tema/portada | 2 | 63 | 3,17 % | 42,2 | 0 |
| /mar-del-plata/ | LatAm | 2 | 55 | 3,64 % | 14,2 | 0 |
| /chiapas/ | LatAm | 2 | 47 | 4,26 % | 45,8 | 23 |
| /bolivia/ | LatAm | 2 | 46 | 4,35 % | 22,0 | 7 |
| /ponferrada/ | España | 2 | 34 | 5,88 % | 20,4 | 0 |
| /vizcaya/ | España | 2 | 14 | 14,29 % | 29,0 | 7 |
| /san-sebastian-de-los-reyes/ | España | 2 | 8 | 25,00 % | 9,9 | 7 |
| /lleida/ | España | 2 | 7 | 28,57 % | 20,1 | 0 |


Las 4 primeras (/cordoba-argentina/, /tucuman/, /chihuahua/, /corrientes/) dan 54 de 142 clics (38 %). La mayoría de las 62 páginas con clics tiene 1 o 2.

### Las 15 primeras por impresiones

| Página | Grupo | Impr. | Clics | Pos. |
|---|---|---|---|---|
| /alicante/ | España | 942 | 1 | 78,5 |
| /cordoba-argentina/ | LatAm | 924 | 19 | 25,0 |
| /precios/ | Tema/portada | 881 | 0 | 85,2 |
| /disenos/ | Tema/portada | 795 | 0 | 65,0 |
| /container-bar/ | Tema/portada | 614 | 0 | 76,2 |
| /ciudad-de-mexico/ | LatAm | 578 | 0 | 53,3 |
| /container/ | Tema/portada | 517 | 0 | 62,6 |
| /las-rozas-de-madrid/ | España | 509 | 0 | 66,7 |
| /tucuman/ | LatAm | 490 | 18 | 10,3 |
| /sevilla/ | España | 454 | 0 | 77,9 |
| /malaga/ | España | 427 | 0 | 77,3 |
| /cantabria/ | España | 423 | 1 | 83,0 |
| /murcia/ | España | 410 | 0 | 69,8 |
| /comunidad-valenciana/ | España | 396 | 0 | 90,7 |
| /interior/ | Tema/portada | 385 | 0 | 39,4 |


### Con impresiones y 0 clics

128 páginas, 12.231 impresiones (60,3 % de las 20.283 impresiones sin ancla). 29 tienen ≥100 impresiones. Mediana de posición: 52,5; 55 de 128 están en posición ≥60. Las 20 mayores:

| Página | Grupo | Impr. | Pos. |
|---|---|---|---|
| /precios/ | Tema/portada | 881 | 85,2 |
| /disenos/ | Tema/portada | 795 | 65,0 |
| /container-bar/ | Tema/portada | 614 | 76,2 |
| /ciudad-de-mexico/ | LatAm | 578 | 53,3 |
| /container/ | Tema/portada | 517 | 62,6 |
| /las-rozas-de-madrid/ | España | 509 | 66,7 |
| /sevilla/ | España | 454 | 77,9 |
| /malaga/ | España | 427 | 77,3 |
| /murcia/ | España | 410 | 69,8 |
| /comunidad-valenciana/ | España | 396 | 90,7 |
| /interior/ | Tema/portada | 385 | 39,4 |
| /mexico/ | LatAm | 384 | 70,4 |
| /cordoba/ | España | 370 | 79,0 |
| /casa-en-un-contenedor/ | Tema/portada | 327 | 68,0 |
| /las-palmas/ | España | 319 | 68,4 |
| /cadiz/ | España | 317 | 77,0 |
| /planos/ | Tema/portada | 288 | 53,8 |
| /almeria/ | España | 258 | 78,4 |
| /ciudad-real/ | España | 251 | 38,0 |
| /canarias/ | España | 246 | 85,5 |


Con posición <30, ≥30 impresiones y 0 clics: /guayaquil/ (22,7; 220 impr.), /venezuela/ (18,6; 97 impr.), /ventajas-y-desventajas-casas-contenedores/ (23,0; 93 impr.), /neuquen/ (9,0; 73 impr.), /salta/ (17,9; 67 impr.), /santa-fe/ (17,4; 49 impr.), /100m2/ (28,8; 41 impr.), /maldonado/ (22,0; 40 impr.), /vitoria/ (9,9; 32 impr.). Son las que tienen visibilidad real sin clics.

### Sin ninguna impresión (activas)

19 páginas activas sin impresiones en los 92 días (ventana de 3 meses, no se sabe si están indexadas): `/alava/`, `/arganda-del-rey/`, `/aviles/`, `/baracaldo/`, `/calvia/`, `/extremadura/`, `/irun/`, `/la-linea-de-la-concepcion/`, `/montevideo/`, `/parla/`, `/pinto/`, `/politica-de-cookies/`, `/ricon-de-la-victoria/`, `/roquetas-de-mar/`, `/san-cugat-del-valles/`, `/santa-coloma-de-gramanet/`, `/sardanona-del-valles/`, `/torrejon-de-arroz/`, `/tres-cantos/`.

Son 17 ciudades españolas, 1 latinoamericana (/montevideo/) y la política de cookies (sí se indexa, pero nadie la busca). Si Google las tiene indexadas hace falta el informe de indexación o la inspección de URL; los datos de rendimiento no lo dicen. Fuera de cuenta por diseño: aviso legal y privacidad (`noindex`) y los tres 301. /calvia/ aparece sin impresiones: es el destino del 301 de /san-bartolome-de-tirajana/ (comprobar que existe como página real en la migración).

Nota: hay slugs casi duplicados (`gerona`/`girona`, `orense`/`ourense`, `cordoba`/`cordoba-argentina`) y `sardanona-del-valles` (parece errata); los pares gerona/girona y orense/ourense están en `search-console.json` con sus impresiones.

## G. Señales de canibalización

**El procedimiento estándar no se puede ejecutar** (consultas con ≥50 impresiones en las que 2 o más URLs reparten ≥20 % de los clics): necesita una tabla consulta×página (API, exportación masiva o filtro por consulta). Resultado: *necesita verificación*. Solo hay indicios indirectos:

| Señal | Números | Lectura | Fuerza |
|---|---|---|---|
| Impresiones por página > impresiones del sitio | Σ páginas (sin anclas) 20.283 frente a 18.576 de la propiedad: +1.707 (+9,2 %) | El informe de páginas cuenta una impresión por cada URL que sale; el de propiedad, una por búsqueda. El exceso sugiere búsquedas en las que salen 2 o más URLs del sitio. Es un mínimo, no una medida. | Media |
| Cabecera sin dueña clara | Consultas genéricas ≥3.480 impresiones; portada 89 | Otras URLs (interior, fotos, planos, container…) salen en lugar de la portada para «casa container». Hipótesis: falta la tabla. | Alta (por confirmar) |
| Córdoba, dos páginas | Consultas con «córdoba»: 584 impresiones (pos. 58,6); /cordoba/ 370 impr. pos. 79,0; /cordoba-argentina/ 924 impr. pos. 25,0 | Las consultas con precio o «casa» y Córdoba tienen posiciones 10–25 (como Argentina) y «container córdoba» 61–72 (como España). Cada país tiene su página, pero Google puede mezclarlas; no hay consulta×país. | Media |
| Cada ciudad, una sola dueña | 13 de las 20 ciudades/países con ≥100 impresiones de página tienen impresiones de consultas ≈ impresiones de página (ratio 0,85–1,20): Alicante 1,10, Sevilla 0,98, Málaga 1,02, Murcia 0,96 | Las variantes de una ciudad («casas contenedor alicante», «container alicante»…) caen en una sola página con posición parecida: no hay competencia interna visible dentro de una ciudad. | Baja (contraindicio) |
| Ciudades de España agrupadas | 32 páginas con ≥50 impr.: mediana 78,8, cuartiles 76,1–82,8 | Posiciones casi iguales para ciudades distintas: coherente con que Google las trate como equivalentes (≈90 % de texto repetido), pero también con simple falta de autoridad. Hipótesis. | Baja/Media |
| Tema + ciudad en la misma consulta | 43 consultas, 403 impresiones | Ej.: «casas contenedores valencia precios» (59 impresiones, pos. 77,5) puede ir a /valencia/ o a /precios/. Poco volumen. | Baja |


**Para cerrarlo**: exportar consulta×página (API o exportación masiva) o, en Search Console, filtrar cada consulta de cabecera y mirar la pestaña Páginas. Con eso se aplica el criterio estándar. Que haya varias URLs no obliga a fusionar: primero ver si sirven intenciones distintas.

## Qué dicen los datos para la migración

- URLs y textos idénticos: sin riesgo añadido. Guardar estos CSV (hash arriba) como línea base y repetir la exportación a las 4, 8 y 12 semanas del cambio de servidor.
- Seguir por separado la portada y las 8 consultas de cabecera (clics, impresiones, posición).
- Comprobar a mano en Google (incógnito, España y Argentina) qué sale para «casa container», «container sevilla» y «casetas de obra en málaga».
- Revisar en el informe de indexación las 19 páginas activas sin impresiones y comprobar /calvia/.
- Páginas con posición <30 y CTR bajo (Guayaquil, Puebla, La Plata, Panamá): están en primera o segunda página sin clics; mejorar sus títulos o descripciones queda fuera de este estudio (contenido intocable sin aprobación).

## Limitaciones

- Solo 3 meses y 142 clics: casi todo son diferencias de 1 o 2 clics; ningún cambio de tendencia es significativo. Las impresiones son más estables que los clics.
- La tabla de consultas es el top 1.000: contiene 33 de los 142 clics (23 %) y el 84,7 % de las impresiones; el resto son consultas anónimas o de cola larga. No se puede saber de qué búsquedas vienen la mayoría de los clics.
- No hay tabla consulta×página: la «página dueña» se infiere por la URL; la canibalización queda en «necesita verificación» con indicios.
- No hay país×dispositivo, país×consulta ni página×país: no se sabe qué parte del tráfico de ordenador es España ni qué consultas vienen de qué país (queda abierta la ambigüedad Córdoba España/Argentina).
- Páginas.csv trae filas con `#ancla` (sitelinks) que suman impresiones con 0 clics. Se suman para los totales (como se pidió) y se usan solo las filas sin ancla para posición y CTR. La suma por páginas no coincide con el total de la propiedad (+9,2 %).
- La posición es un promedio de todas las impresiones (incluidas las de posiciones 80–100), no un puesto fijo; la mezcla de consultas cambia la media (la mejora de 62,3 a 55,3 no prueba subidas concretas).
- Sin volumen de búsqueda externo (Keyword Planner, Semrush, Ahrefs: los conectores de marketing no están autorizados), sin observación de resultados (SERP) con fecha y sin competidores. La intención de «container + ciudad» y «casetas de obra» es una hipótesis. Las pistas de cabecera usan solo datos propios.
- La clasificación de consultas (tema, región, intención) es por reglas de texto: puede haber errores (nombres de ciudad compartidos, palabras pegadas como «contenedoreslasrozas»). El resultado fila a fila está en el JSON.
- La lista de anomalías de Google es del 2026-10-08: no cubre del 08-10 al 29-11 y no se ha consultado. No hay informe de indexación ni de acciones manuales.
- Pasos de las guías omitidos por exigir escribir en el repositorio o usar herramientas que no tengo: `index.md` de trabajo, `query-corpus.json`, `seo-performance-run.json` validado con los scripts del plugin, un `.md` por cada paso, y operaciones con Bing/IndexNow. Se entrega este informe y `search-console.json`, con el SHA-256 de cada CSV.
