// Reglas de Netlify que dependen de los datos o del interruptor de Google. Se ejecuta después de
// `astro build` (package.json → build) y escribe dist/_redirects y, en las vistas previas, dist/_headers.
// Netlify lee dist/_redirects antes que las reglas de netlify.toml. Estudio SEO del 04-12-2026
// (informes/estudio-seo-04-12/tecnico.md, 1.2 y 2.3), aprobado por el usuario el 04-12-2026.
//
// 1. Copia en netlify.app -> dominio (301). Solo con el interruptor encendido (site.json → indexar)
//    y en la compilación de producción: hasta la Fase 7, casacontainers.netlify.app sigue siendo la copia de pruebas.
// 2. Vistas previas de Netlify (deploy-preview, branch-deploy): cabecera X-Robots-Tag: noindex en todo
//    (además del noindex del HTML, src/lib/indexar.ts), para que Google no indexe esas copias.
// 3. Direcciones antiguas de WordPress /?p=ID y /?page_id=ID -> su página, como hacía WordPress.
//    Netlify no documenta cómo comparar un parámetro con un valor fijo, así que va en dos saltos:
//    /?p=1857 -> /wp-id/1857 -> /100m2/. Netlify reenvía el ?p= en cada salto: por eso la portada (id 12)
//    se sirve con 200 en /wp-id/12 (lleva canonical a /) en vez de redirigir a /, que haría un bucle.
//    Un id que no es de ninguna página da 404.
import fs from 'node:fs';
import path from 'node:path';

const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const cambios = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8'));
const contexto = process.env.CONTEXT || 'local';
const vistaPrevia = contexto !== 'local' && contexto !== 'production';
const redirigidas = cambios.redirecciones?.cambios ?? {};

if (!fs.existsSync('dist')) throw new Error('Falta dist/: ejecuta antes astro build');

const reglas = ['# Generado por scripts/reglas-netlify.mjs (no editar a mano).'];

if (site.indexar && !vistaPrevia) {
  if (!site.netlify_sitio) throw new Error('Falta site.json → netlify_sitio');
  reglas.push('', '# Copia en netlify.app -> dominio', `https://${site.netlify_sitio}.netlify.app/* https://${site.dominio}/:splat 301!`);
}

const paginas = fs.readdirSync('src/content/pages').map((f) => JSON.parse(fs.readFileSync(path.join('src/content/pages', f), 'utf8')));
const porId = [];
for (const p of paginas) {
  let ruta = new URL(p.url).pathname;
  ruta = redirigidas[ruta] ?? ruta;
  if (!fs.existsSync(path.join('dist', ruta, 'index.html'))) throw new Error(`La página ${p.id} (${ruta}) no está en dist/`);
  porId.push([Number(p.id), ruta]);
}
porId.sort((a, b) => a[0] - b[0]);
reglas.push('', '# Direcciones antiguas de WordPress (?p=ID y ?page_id=ID)', '/ p=:id /wp-id/:id 301!', '/ page_id=:id /wp-id/:id 301!');
for (const [id, ruta] of porId) reglas.push(ruta === '/' ? `/wp-id/${id} /index.html 200` : `/wp-id/${id} ${ruta} 301`);

fs.writeFileSync('dist/_redirects', reglas.join('\n') + '\n');

if (vistaPrevia) fs.writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex\n');

console.log(`reglas-netlify (${contexto}): ${porId.length} páginas con ?p=/?page_id=` +
  `${site.indexar && !vistaPrevia ? ', netlify.app -> dominio' : ''}${vistaPrevia ? ', vista previa con noindex' : ''}`);
