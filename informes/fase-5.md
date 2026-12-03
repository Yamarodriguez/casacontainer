# Fase 5 — Formulario

Fecha: 03-12-2026 · Estado: **subido a GitHub (main) el 03-12-2026**, con el sí del usuario («Sí, súbelo»). Falta la prueba de verdad (un envío que llegue al correo), que solo se puede hacer con la web en Netlify.

## Cómo es en la web de ahora (XML de WordPress, Contact Form 7)

| | Presupuesto (CF7 4686) | Catálogo (CF7 4709) |
|---|---|---|
| Dónde sale | /presupuesto-casa-contenedor/ | /catalogo/ |
| Campos | Tu nombre, Teléfono, Email, Provincia/Localidad, Asunto/consulta y la casilla de la política de privacidad (todos obligatorios) | Los mismos |
| Botón | «Enviar» | «DESCARGAR» (no descarga nada: avisa de que se enviará) |
| Aviso de «enviado» | «Gracias por tu mensaje. Ha sido enviado.» | «En este momento no se puede descargar, será enviado cuando este disponible. Gracias» |
| Correo a | casacontainer@casacontainer.info, asunto «Presupuesto» | casacontainer@casacontainer.info, asunto «Catalogo» |

## Qué hay en la web nueva

- Los dos formularios, con el mismo aspecto, campos, botones y avisos que ahora: textos sacados tal cual del XML.
- Corregido el 03-12: los avisos de error y el de «enviado» del catálogo no eran exactamente los de ahora; ya lo son.
- Se envían con Netlify Forms sin salir de la página. El asunto del correo es «Presupuesto» o «Catalogo», como ahora (campo oculto `subject`).
- Antispam: campo trampa invisible y el filtro propio de Netlify.
- Sin JavaScript, el envío lleva a /gracias/ o /gracias/catalogo/, con el mismo aviso de cada formulario. Las dos páginas llevan `noindex` y no están en el mapa del sitio. Antes, /gracias/ decía «te responderemos lo antes posible», una frase que no estaba en la web de ahora: quitada.
- Se guarda también desde qué página se envió (campo «pagina»).
- Retoque de diseño (public/original/mejoras.css, se apaga con el resto de retoques): en la web de ahora el aviso de «enviado» sale en gris oscuro y los de cada campo en rojo, los dos sobre el fondo azul, y casi no se leen. Ahora salen en blanco y en una etiqueta blanca con letra roja. Mismos textos.

## Comprobado

- `npm run todo`: 0 (214 páginas: se suma /gracias/catalogo/). `npm run todo:visual`: 0.
- En el navegador (/catalogo/ y /presupuesto-casa-contenedor/): campos vacíos → avisos en cada campo; sin marcar la casilla → aviso de aceptar; envío correcto (simulado) → mensaje de «enviado» de cada formulario.

No comprobado: que el envío llegue al correo. Hace falta la web en Netlify.

## Lo que tienes que hacer tú en Netlify (cuando esté conectado)

Los nombres de los menús de Netlify cambian a veces: se comprueban en pantalla al hacerlo, contigo.

1. **Activar los formularios**: en el sitio, *Forms* → *Enable form detection*. Después hay que volver a publicar (*Deploys* → *Trigger deploy*) para que los encuentre. Deben salir dos: «presupuesto» y «catalogo».
2. **Aviso por correo**: *Site configuration* → *Notifications* → *Emails and webhooks* → *Form submission notifications* → *Add notification* → *Email notification*: a casacontainer@casacontainer.info, para «Any form» (los dos).
3. **Prueba**: con tu permiso, envío uno de prueba de cada formulario desde la dirección de netlify.app y miras que llegue (y que no caiga en spam).

**Sin esa prueba no se pasa a la Fase 7.**
