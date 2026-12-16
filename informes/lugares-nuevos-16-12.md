# 17 páginas nuevas de lugares de España (16-12-2026)

Estado: **publicado** el 16-12-2026 (main, 6002962; «Sí, publica todo»). Comprobadas en casacontainer.info las 223 páginas del mapa: abren, sin noindex, con un H1. Pedidas por el usuario el 16-12-2026 («misma estructura, nombre de la imagen, H1 y H2, y mejoras para todas las que faltan y 10 más»).

## Cuáles
- **Las 7 que faltaban**: Gran Canaria, Lanzarote, Fuerteventura, La Palma, Jávea, Talavera de la Reina, Castilla y León.
- **8 más que Google ya sugiere** (señal floja): Paterna, Torrijos, Chiclana de la Frontera, Crevillente, Menorca, Formentera, Güímar, Mar Menor.
- **2 grandes sin página**: San Sebastián y Santiago de Compostela. Google solo sugiere «casas prefabricadas», no «casas contenedores».

No hay volúmenes de búsqueda: siguen pendientes del Planificador de palabras clave.

## Igual que Madrid
Se usa Madrid como molde, no Valencia: en Valencia los modelos están puestos como H2. Mismo orden, mismo H1 y mismos H2 con el nombre del lugar, y la foto con el mismo patrón: `Casas-contenedores-Lanzarote.jpg`.

## Mejoras
- Textos propios en cada lugar: licencia, suelo rústico, aislamiento, viento, radón, transporte, pasos, ventajas y preguntas. Entre dos páginas nuevas coincide de media un 18 % del texto (máximo 26 %); entre Madrid y Toledo, un 98 %.
- Datos de fuentes oficiales, enlazadas al final: leyes de cada comunidad (BOE), Código Técnico, INE y puertos. Los consejos generales (orientación, pedir varias ofertas, plazos) no llevan fuente.
- Resumen del lugar arriba y preguntas propias, que también se marcan para Google.
- Erratas del molde corregidas («Interio», «Descagra», «Catalogo»).
- Fuera los tres anuncios vacíos de «NO HAY EMPRESA ANUNCIADA».
- Título de 60 letras como mucho y descripción de 155 como mucho.
- Enlaces: en el menú «Provincias», desde «Otras ciudades» y entre lugares cercanos. Por eso cambian también los enlaces de «Otras ciudades» en algunas páginas de España que ya existían.

## Fotos
Son fotos que ya estaban en la web, copiadas con el nombre de cada lugar. No son de esos sitios: el texto de la foto dice «diseño de ejemplo». Tres repiten foto con otro encuadre (Lanzarote, Formentera y Chiclana) y la de Güímar es la común de las ciudades sin su rótulo.

Se descartó `casas-contenedores-permanente.png` porque lleva la marca de agua de otra empresa.

## Comprobado
- `npm run todo` a 0 (225 páginas auditadas) y `npm run todo:visual` a 0.
- Las 17, a 1400 y 390 px: un H1, sin desbordes, sin errores y con la tabla de contenidos funcionando.

## Cómo se cambia
Textos en `src/data/lugares/`; las genera `npm run lugares-nuevos` (también al final de `npm run generar`). Decisión en `cambios-aprobados.json` → `lugares_nuevos` y `menu_anadidos`.
