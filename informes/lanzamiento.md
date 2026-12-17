# Fase 7 — Lanzamiento (preparación, 15-12-2026)

## 16-12-2026: el dominio ya está en Netlify
Los servidores DNS del dominio pasaron de OVH a Netlify el 15-12 a las 15:07 UTC (registro del dominio). Visto el 16-12:

| Qué | Estado |
|---|---|
| Web y HTTPS | casacontainer.info abre la web nueva; http y www redirigen bien |
| Correo | **Sin registros MX ni TXT en Netlify**: los mensajes al dominio dejan de llegar según caduca la memoria de cada servidor |
| Google | **La web real lleva noindex** y el robots.txt no anuncia el mapa. **Resuelto el 16-12** (main, 4c03807): 206 páginas comprobadas en el dominio, sin noindex, y el robots.txt ya anuncia el mapa |

Registros que hay que crear en Netlify (Domains → casacontainer.info → DNS records). Nombre: `@` o vacío.

| Tipo | Valor | Prioridad |
|---|---|---|
| MX | mx1.mail.ovh.net | 1 |
| MX | mx2.mail.ovh.net | 5 |
| MX | mx3.mail.ovh.net | 100 |
| TXT | v=spf1 include:mx.ovh.com ~all | |
| TXT | google-site-verification=AxqG-1mgKkoNBi8xNIMxe10Lhq9VT0hlKjDwthZaGZw | |
| TXT | openai-domain-verification=dv-NDCwTTj3agP0YIYIsUgcgQKn | |

Los servidores de OVH siguen respondiendo con la zona antigua: de ahí salen estos valores. No aparecen subdominios de correo, DKIM ni DMARC entre los nombres habituales.

Lo que sigue es la preparación del 15-12, anterior al cambio.

## Comprobado hoy
| Qué | Resultado |
|---|---|
| Netlify | **Vuelve a publicar** (15-12, con afd6eab; salió también el cambio del 10-12). No se sabe por qué se saltó aquella publicación: si se repite, mirarlo en *Deploys* |
| Formularios en Netlify | **Activados** (15-12, tras publicar a5cd725): Netlify ya quita `data-netlify` del HTML publicado, señal de que los detecta. El 16-12 (12:38 UTC), un envío de prueba de cada formulario, con permiso del usuario: los dos aceptados (200; un formulario inventado da 404). El usuario confirma que llegaron los dos avisos |
| Google | La web de prueba lleva `noindex`, como debe ser |
| Redirecciones | /elda/, /siero/, /san-bartolome-de-tirajana/, /por-dentro/, /girona/ y /orense/ dan 301 a su sitio |
| Direcciones que conoce Google | Las 520 filas de Search Console del 15-12 (190 páginas distintas): 517 abren directas, 3 llegan por su 301 y ninguna falla, probadas en netlify.app. De los 329 enlaces a apartados (#), solo falta uno, sin clics: /container/#Tipo_de_contenedor |
| DNS | Iguales que el 01-12 (`origen/dns-antes.json`). Sin DMARC, DKIM ni subdominios de correo entre los nombres habituales; puede haber otros que solo se ven en el panel de OVH |

No se ha podido ver el panel de Netlify: el navegador de Claude lo tiene bloqueado.

## Antes de lanzar (bloquea)
1. Netlify: formularios ya activados (15-12); falta confirmar el aviso a casacontainer@casacontainer.info.
2. Un envío real de cada formulario que llegue al correo, con permiso del usuario.
3. Captura de la zona DNS completa de OVH, para compararla con `origen/dns-antes.json`.
4. Mensaje de privacidad de AdSense para Europa: activo o no.

## Punto de partida en Google, para comparar después
| Archivo de Search Console | Fechas | Clics | Apariciones | Páginas con clics |
|---|---|---|---|---|
| 01-12 | 30-08 a 29-11 (92 días) | 142 | 18.576 | 62 |
| 15-12 | 14-09 a 13-12 (91 días) | 147 | 19.709 | 64 |

Los dos son de 3 meses y se solapan. El de 16 meses sigue pendiente: no bloquea el lanzamiento.

## El día del cambio, en este orden
1. Interruptor `indexar` encendido, `npm run todo` a 0, subir. Ojo: al encenderlo, casacontainers.netlify.app pasa a redirigir al dominio (`scripts/reglas-netlify.mjs`), que hasta el paso 3 sigue siendo WordPress. Por eso el `noindex` se mira en el HTML de la dirección propia de esa publicación (la que da Netlify en *Deploys*), no en netlify.app. Pasos 1 a 3, seguidos.
2. Netlify: añadir casacontainer.info y www como dominios del sitio.
3. OVH: los DNS **se quedan en OVH**. Solo cambia esto:

| Registro | Hoy | Nuevo |
|---|---|---|
| A (raíz) | 54.36.145.173 | la IP que indique Netlify en su panel |
| **AAAA (raíz)** | 2001:41d0:301:4::28 | **borrarlo**: si se queda, parte de la gente seguiría viendo el WordPress |
| www | A 54.36.145.173 | CNAME a casacontainers.netlify.app |
| TXT SPF | `v=spf1 -all` | `v=spf1 include:mx.ovh.com ~all` |
| MX y los otros dos TXT | — | **no se tocan** (correo, Google y OpenAI) |

4. Certificado HTTPS activo en Netlify.
5. `node kit/herramientas/comprobar-lanzamiento.mjs despues casacontainer.info G-1M6Z3PJ4QK pub-7333712322602518` a 0. Repetir a las 2 y a las 24 horas.
6. `npm run comprobar:web -- https://casacontainer.info` a 0.
7. Enviar y recibir un correo del dominio.
8. Mapa del sitio en Search Console; alta en Bing importando desde Search Console.
9. El hosting de WordPress se mantiene un mes más.

**Para volver atrás:** poner en OVH los valores de la columna «Hoy».
