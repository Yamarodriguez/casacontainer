// Auditoría de la Fase 4: compila una copia aparte (dist-auditoria/) con el interruptor
// de Google encendido (AUDITORIA_INDEXAR=1, sin tocar site.json ni subir nada) y revisa
// cada página como la verá Google el día del lanzamiento:
// título, descripción, canónica, og:image, un solo H1, noindex solo donde toca, datos
// estructurados válidos, enlaces que llegan a cada página indexable, mapa, robots y llms.txt.
// Deja el detalle en informes/auditoria-seo.json. Sale con 1 si hay algún fallo.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const SALIDA = 'dist-auditoria';
const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
const cambios = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8'));
const D = `https://${site.dominio}`;

if (!process.argv.includes('--sin-compilar')) {
  console.log('Compilando una copia con el interruptor encendido…');
  const r = spawnSync('npx', ['astro', 'build', '--outDir', SALIDA], { stdio: ['ignore', 'ignore', 'inherit'], shell: process.platform === 'win32', env: { ...process.env, AUDITORIA_INDEXAR: '1' } });
  if (r.status !== 0) { console.error('La compilación de la auditoría ha fallado'); process.exit(1); }
}

const decode = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const meta = (h, re) => decode((h.match(re) || [])[1] || '');

// Las de WordPress y las nuevas (src/content/nuevas)
const paginas = ['src/content/pages', 'src/content/nuevas'].filter((c) => fs.existsSync(c)).flatMap((c) => fs.readdirSync(c).map((f) => JSON.parse(fs.readFileSync(path.join(c, f), 'utf8'))));
const redirigidas = new Set(Object.keys(cambios.redirecciones?.cambios ?? {}));
const sinIndexar = new Set(cambios.paginas_sin_indexar?.paginas ?? []);
const noindexOriginal = (slug) => /noindex/.test(seo[slug]?.robots || '');

const fallos = [];
const delOriginal = []; // huecos que ya tiene la web de ahora y que no se cambian (los textos son intocables)
const enlacesA = new Map(); // ruta -> páginas que enlazan a ella
const fichas = [];

for (const p of paginas) {
  const ruta = new URL(p.url).pathname;
  if (redirigidas.has(ruta)) continue;
  const fichero = path.join(SALIDA, decodeURI(ruta), 'index.html');
  if (!fs.existsSync(fichero)) { fallos.push(`${ruta}: no se ha generado`); continue; }
  const h = fs.readFileSync(fichero, 'utf8');
  const debeIndexarse = !noindexOriginal(p.slug) && !sinIndexar.has(p.slug);
  const f = {
    ruta,
    titulo: meta(h, /<title>([^<]*)<\/title>/i),
    descripcion: meta(h, /<meta name="description" content="([^"]*)"/i),
    canonica: meta(h, /<link rel="canonical" href="([^"]*)"/i),
    ogImagen: meta(h, /<meta property="og:image" content="([^"]*)"/i),
    h1: (h.match(/<h1[\s>]/g) || []).length,
    noindex: /<meta name="robots" content="noindex/.test(h),
    debeIndexarse,
  };
  fichas.push(f);
  if (!f.titulo) fallos.push(`${ruta}: sin título`);
  if (!f.descripcion) {
    if (!seo[p.slug]?.descripcion && !p.nueva) delOriginal.push(`${ruta}: sin descripción (tampoco la tiene la web de ahora)`);
    else fallos.push(`${ruta}: sin descripción`);
  }
  if (f.canonica !== p.url) fallos.push(`${ruta}: canónica «${f.canonica}» (debe ser ${p.url})`);
  if (!f.ogImagen) fallos.push(`${ruta}: sin og:image`);
  else if (f.ogImagen.startsWith(D) && !fs.existsSync(path.join(SALIDA, decodeURI(new URL(f.ogImagen).pathname)))) fallos.push(`${ruta}: la og:image no existe (${f.ogImagen})`);
  if (f.h1 !== 1) fallos.push(`${ruta}: ${f.h1} H1`);
  if (debeIndexarse && f.noindex) fallos.push(`${ruta}: lleva noindex con el interruptor encendido`);
  if (!debeIndexarse && !f.noindex) fallos.push(`${ruta}: debería llevar noindex (lo lleva en la web de ahora)`);

  // Datos estructurados: JSON válido y con los tipos de base
  const bloques = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let tipos = [];
  for (const b of bloques) {
    try { tipos.push(...(JSON.parse(b)['@graph'] ?? []).map((n) => n['@type'])); } catch { fallos.push(`${ruta}: datos estructurados con JSON roto`); }
  }
  for (const t of ['Organization', 'WebSite', 'WebPage']) if (!tipos.includes(t)) fallos.push(`${ruta}: falta ${t} en los datos estructurados`);
  if (ruta !== '/' && !tipos.includes('BreadcrumbList')) fallos.push(`${ruta}: faltan las migas en los datos estructurados`);
  f.tipos = [...new Set(tipos)];

  // Enlaces internos que salen de esta página (para ver qué páginas no reciben ninguno)
  for (const m of h.matchAll(/<a\b[^>]*\bhref="([^"#?]*)[^"]*"/g)) {
    let u = decode(m[1]);
    if (u.startsWith(D)) u = u.slice(D.length) || '/';
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    try { u = decodeURI(u); } catch {}
    if (!u.endsWith('/') && !path.extname(u)) u += '/';
    if (u === decodeURI(ruta)) continue;
    (enlacesA.get(u) ?? enlacesA.set(u, new Set()).get(u)).add(ruta);
  }
}

// Ninguna página indexable sin enlaces que lleguen (desde otra página de la web)
// (las que ya están así en la web de ahora, en fallos-original.json, se cuentan aparte)
const sinEnlacesOriginal = new Set(JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8')).paginas_sin_enlaces?.paginas ?? []);
const huerfanas = fichas.filter((f) => f.debeIndexarse && f.ruta !== '/' && !(enlacesA.get(decodeURI(f.ruta))?.size));
for (const f of huerfanas) {
  if (sinEnlacesOriginal.has(f.ruta)) delOriginal.push(`${f.ruta}: ninguna página enlaza a ella (igual que en la web de ahora)`);
  else fallos.push(`${f.ruta}: ninguna página enlaza a ella`);
}
// Y al revés: si una de esas ya recibe enlaces, sobra en la lista
for (const r of sinEnlacesOriginal) if (enlacesA.get(r)?.size) fallos.push(`${r}: ya recibe enlaces; quitarla de fallos-original.json → paginas_sin_enlaces`);

// Mapa del sitio: todas las indexables, ninguna con noindex, con fecha y fotos
const mapa = fs.readFileSync(path.join(SALIDA, 'sitemap.xml'), 'utf8');
const urlsMapa = mapa.split('<url>').slice(1);
const enMapa = new Set(urlsMapa.map((u) => (u.match(/<loc>([^<]+)<\/loc>/) || [])[1]));
for (const f of fichas) {
  const url = D + f.ruta;
  if (f.debeIndexarse && !enMapa.has(url)) fallos.push(`${f.ruta}: no está en el mapa del sitio`);
  if (!f.debeIndexarse && enMapa.has(url)) fallos.push(`${f.ruta}: está en el mapa y lleva noindex`);
}
const sinFecha = urlsMapa.filter((u) => !u.includes('<lastmod>')).length;
const sinFotos = urlsMapa.filter((u) => !u.includes('<image:loc>')).length;
if (sinFecha) fallos.push(`mapa del sitio: ${sinFecha} direcciones sin fecha`);

// robots.txt con el mapa (con el interruptor encendido) y llms.txt con descripción en todas
const robots = fs.readFileSync(path.join(SALIDA, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${D}/sitemap.xml`)) fallos.push('robots.txt no anuncia el mapa con el interruptor encendido');
if (/Disallow:\s*\/\s*$/m.test(robots)) fallos.push('robots.txt bloquea toda la web');
const llms = fs.readFileSync(path.join(SALIDA, 'llms.txt'), 'utf8');
const lineasLlms = llms.split('\n').filter((l) => /^- \[/.test(l) && !/sitemap\.xml|aviso-legal|politica-de-/.test(l));
const llmsSinDesc = lineasLlms.filter((l) => !/\)\: \S/.test(l));
if (llmsSinDesc.length) fallos.push(`llms.txt: ${llmsSinDesc.length} páginas sin descripción`);
for (const f of fichas.filter((x) => x.debeIndexarse && !/^\/(aviso-legal|politica-de-[a-z]+)\/$/.test(x.ruta))) {
  if (!llms.includes(`(${D}${f.ruta})`)) fallos.push(`${f.ruta}: no está en llms.txt`);
}

const tipos = {};
for (const f of fichas) for (const t of f.tipos) tipos[t] = (tipos[t] ?? 0) + 1;
const resumen = {
  fecha: new Date().toISOString().slice(0, 10),
  paginas: fichas.length,
  indexables: fichas.filter((f) => f.debeIndexarse).length,
  conNoindex: fichas.filter((f) => f.noindex).map((f) => f.ruta),
  mapa: { direcciones: urlsMapa.length, sinFecha, sinFotos },
  llms: { lineas: lineasLlms.length, sinDescripcion: llmsSinDesc.length },
  datosEstructurados: tipos,
  menosEnlazadas: fichas.filter((f) => f.debeIndexarse && f.ruta !== '/').map((f) => [f.ruta, enlacesA.get(decodeURI(f.ruta))?.size ?? 0]).sort((a, b) => a[1] - b[1]).slice(0, 10),
  delOriginal,
  fallos,
};
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/auditoria-seo.json', JSON.stringify(resumen, null, 1));
console.log(`Auditoría SEO (interruptor encendido en una copia): ${fichas.length} páginas, ${resumen.indexables} indexables, ${urlsMapa.length} en el mapa, ${fallos.length} fallos, ${delOriginal.length} huecos del original`);
fallos.slice(0, 15).forEach((x) => console.log('  ' + x));
process.exit(fallos.length ? 1 : 0);
