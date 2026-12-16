# Ciudades y lugares de España que faltan en casacontainer.info

Fecha: 16-12-2026 · Estado: **solo análisis, en local. No se ha creado ninguna página ni cambiado nada de la web.**

Lista completa, con habitantes y señales de búsqueda: [lugares-que-faltan.xlsx](lugares-que-faltan.xlsx) (solo en tu ordenador; no se sube a GitHub).

## 1. Conclusión

- **El mapa ya está casi completo.** Están las 50 provincias y 108 de los 153 municipios de más de 50.000 habitantes.
- **Faltan 45 municipios de más de 50.000 habitantes** (326 si se baja a 20.000), pero para casi ninguno hay señales de que se busquen casas contenedor allí.
- **Lo que de verdad falta son 7 lugares:** Gran Canaria, Lanzarote, Fuerteventura, La Palma, Jávea, Talavera de la Reina y Castilla y León.
- **No conviene crear las 326.** Las 129 páginas de lugares de España que ya hay suman 26 clics en 3 meses. Más páginas con el mismo texto no arreglan eso y pueden perjudicar.

## 2. Qué hay y qué falta

| Tipo de lugar | Con página | Faltan |
|---|---|---|
| Provincias | 50 de 50 | Ninguna |
| Comunidades autónomas | 15 de 17 | Castilla y León, Castilla-La Mancha |
| Ciudades autónomas | 0 de 2 | Ceuta, Melilla |
| Islas principales | 3 (Mallorca, Ibiza, Tenerife) | Gran Canaria, Lanzarote, Fuerteventura, La Palma, Menorca, La Gomera, El Hierro, Formentera |
| Municipios de más de 100.000 hab. | 64 de 69 | Palma, Santa Cruz de Tenerife, San Sebastián, Dos Hermanas, Santiago de Compostela |
| Municipios de 50.000 a 100.000 hab. | 44 de 84 | 40 (los más grandes: Cornellá, Torrente, Chiclana, Pozuelo, Arona) |
| Municipios de 20.000 a 50.000 hab. | 3 de 284 | 281 |

- Las comunidades de una sola provincia (Madrid, Murcia, Asturias…) cuentan como cubiertas por su página.
- Palma y Santa Cruz de Tenerife casi no son huecos: /mallorca/ y /tenerife/ ya responden a lo mismo.
- /canarias/ no nombra Gran Canaria, Lanzarote, Fuerteventura ni La Palma.

## 3. Las que yo haría

### Primero (hay señales claras)

| Lugar | Habitantes 2026 | Señal de búsqueda | Qué lo cubre hoy |
|---|---|---|---|
| Gran Canaria | 876.693 | 5 sugerencias de Google · 168 apariciones en Search Console (36 con «casa»), posición 83-90 | /las-palmas/ y /canarias/ |
| Lanzarote | 169.604 | 4 sugerencias | /arrecife/, que no ha salido ni una vez |
| Fuerteventura | 131.705 | 4 sugerencias | /canarias/ |
| La Palma | 86.818 | 5 sugerencias · 4 apariciones | /canarias/ |
| Jávea | 31.481 | 2 sugerencias · 45 apariciones, posición 72-76 | /alicante/ |
| Talavera de la Reina | 84.757 | 3 sugerencias | /toledo/ |
| Castilla y León | 2.415.542 | 2 sugerencias | Sus 9 provincias |

- **Jávea** es el único municipio sin página que ya sale en Search Console con «casas contenedores».
- **Gran Canaria** tiene que hablar de la isla entera; si no, competirá con /las-palmas/.

### Después (señales flojas: confirmar antes)

Paterna y Torrijos (2 sugerencias); Chiclana, Crevillente, Menorca, Formentera, Güímar y Mar Menor (1 sugerencia). En Torrijos puede que la gente busque una empresa de allí.

### No haría ahora

- **San Sebastián, Santiago de Compostela, Dos Hermanas, Orihuela, Gandía, Estepona, Benidorm…** Son grandes, pero Google solo sugiere «casas prefabricadas» con su nombre, que es otra búsqueda.
- **Cornellá, Pozuelo, Arona, Getxo, Torremolinos…** Ni siquiera eso.
- **Castilla-La Mancha, Ceuta y Melilla.** Sin señales. Ceuta y Melilla, solo si se pueden atender pedidos allí.

## 4. Por qué no crear muchas

| 129 páginas de lugares de España (3 meses, sin contar /espana/) | |
|---|---|
| Clics en total | 26 |
| Páginas con algún clic | 24 |
| Páginas con menos de 10 apariciones | 63 |
| Páginas que no han salido nunca | 17 |

Las páginas actuales se repiten entre sí un 90 % de media. Google trata como contenido de poco valor las páginas iguales en las que solo cambia la ciudad, y eso puede arrastrar al resto de la web.

**Condición para cada página nueva:** texto propio y con fuente. Por ejemplo: normativa y licencia de ese municipio o isla, transporte del contenedor por barco en las islas, salitre y viento en la costa, y precios con fecha. Si no hay datos propios, mejor no hacerla.

## 5. De paso: tres direcciones que llevan a otra provincia

Estaban así en WordPress y se conservaron a propósito. Al que entra le sale una ciudad que no tiene que ver:

| Dirección antigua | Ahora lleva a | Tendría más sentido |
|---|---|---|
| /elda/ (Alicante) | /villareal/ (Castellón) | /alicante/ |
| /siero/ (Asturias) | /villareal/ (Castellón) | /asturias/ |
| /san-bartolome-de-tirajana/ (Gran Canaria) | /calvia/ (Mallorca) | /las-palmas/, o /gran-canaria/ si se crea |

## 6. Orden propuesto

1. **Quitar el noindex de la web publicada.** Comprobado el 16-12: casacontainer.info sigue diciendo a Google que no la muestre. El cambio está hecho en local, sin publicar. Antes de eso, ninguna página nueva sirve.
2. Una página de muestra: **Lanzarote** o **Jávea**, con texto propio y fuentes, para que la apruebes.
3. Si gusta, las otras seis.
4. A las 8-12 semanas, mirar Search Console y decidir sobre el segundo grupo.

## 7. De dónde salen los datos y qué no se sabe

- **Habitantes:** INE, cifras oficiales por municipio a 1 de enero de 2026 (tabla 29005). Las islas son la suma de sus municipios; Lanzarote incluye La Graciosa.
- **Search Console:** dos exportaciones de 3 meses (hasta el 29-11 y hasta el 15-12). De cada búsqueda se usa la cifra más alta de las dos. Cada exportación solo trae las 1.000 búsquedas principales.
- **Sugerencias de Google:** lo que completa el buscador en España al escribir «casas contenedores…» con el nombre del lugar (16-12-2026). Dicen que algo se busca, **no cuánto**. Se han mirado los municipios que faltan de más de 30.000 habitantes y una selección de costa, islas y comarcas; de los de 20.000 a 30.000, solo algunos.
- **Volumen mensual de búsquedas: pendiente.** Hace falta Keyword Planner, Semrush o Ahrefs. No se ha inventado ninguno.
- **Municipios de 50.000 o más:** los de la lista del Excel; «con página» quiere decir que la web tiene una con su nombre.
