# Muestra: precios y permisos de Argentina y México (17-12-2026)

Estado: **aprobado por el usuario («Sí, publícalas») y subido a main el 17-12-2026.**

| Página | Título de Google | Qué cuenta |
|---|---|---|
| /precios-argentina/ | Precio de una casa container en Argentina (2026) | Casas de 15 a 90 m², contenedor vacío en dólares y pesos, gastos aparte |
| /permisos-argentina/ | Permisos para una casa container en Argentina (2026) | Mar del Plata, Bariloche y Córdoba capital |
| /precios-mexico/ | Precio de una casa contenedor en México (2026) | Casas de 15 a 90 m² con y sin IVA, contenedor vacío en dos ciudades, fletes |
| /permisos-mexico/ | Permisos para una casa contenedor en México (2026) | Medidas mínimas y trámites de Ciudad de México y Chihuahua |

- Textos: src/data/temas/*.mjs. Generador: scripts/temas-pais.mjs (npm run temas-pais, al final de npm run generar).
- Menú de los dos países: «Precios» y «Permisos» llevan a su página (cambios-aprobados.json -> temas_pais). Las generales y los textos de antes, sin tocar.
- Cada cifra enlaza su fuente; las 25 fuentes abren bien (17-12-2026).
- Comprobaciones: `npm run todo` y `npm run todo:visual` a 0.

## Límites de los datos
- México: los precios de casas son de un solo fabricante (TECTUME, Hermosillo). Su promoción de 30 m² acaba el 31-12-2026: revisarla en enero.
- Chihuahua: la versión leída del reglamento llega a 2020 (avisado en la página).
- Mar del Plata: la ordenanza, por la prensa; no se ha leído el texto final. Falta su reglamentación.
- Sin datos comprobables, fuera: Tucumán (su web no abre), San Martín de los Andes (solo citada), Mérida.
- Volúmenes de búsqueda: pendientes del Keyword Planner.
- hreflang entre /precios/ y sus versiones de país: sin poner; decidir si se aprueba la muestra.
