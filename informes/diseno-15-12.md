# Diseño nuevo, final solo con España y etiquetas de país (15-12-2026)

Aprobado por el usuario el 15-12-2026 («Sí, a toda la web») con la muestra de la portada.

## Qué cambia
- **Aspecto de las 211 páginas**: cabecera fija de una línea con «Presupuesto» como botón, primera pantalla con título, foto y botones, banda con la lista de contenidos, modelos en una sola rejilla, y secciones de foto y texto. Los mismos textos, fotos, enlaces y orden.
- **Primera pantalla**: dos botones nuevos, «Presupuesto» y «Catalogos», a páginas que ya existen.
- **Final de las páginas**: la portada enlaza solo a España y sus 65 ciudades. De las 15 páginas de país y de Guanajuato sale el bloque de otros países; cada país conserva la lista de sus ciudades. El menú «Paises» sigue.
- **Etiquetas de país (hreflang)**: portada (x-default) y 15 páginas de país, todas con la misma lista. En las ciudades no: ninguna es la versión de otra.
- **Estilos pegados** en los textos (colores, tamaños, justificado) y párrafos vacíos: no se pintan. El texto no cambia.
- La foto que comparten la portada y las ciudades lleva un rótulo pegado: se recorta para que no salga en la primera pantalla.

## Comprobado
- npm run todo a 0: encabezados, textos, fotos, enlaces, menú, formularios y mapas iguales que en WordPress, salvo lo aprobado.
- npm run todo:visual a 0, ahora sin excepciones de contraste y con las preguntas y la tabla de contenidos abiertas.
- Menú, tabla de contenidos, preguntas y formulario probados en ordenador y móvil (el envío, solo simulado en local).
- Velocidad en móvil simulado: la foto principal se ve en 1,1-1,2 s (antes, 1,4-1,6) y la página no da saltos.

## Restos del original que siguen igual
- «[wpdreams_ajaxsearchlite]» visible en la página de empresas.
- «enlace» suelto en dos frases de la introducción, en unas 200 páginas.
- 5 imágenes de /planos/ que apuntan a ChatGPT y nunca cargaron: siguen en el código, pero ya no se ve el icono de imagen rota.
- La página de Política de Cookies no tiene texto.
