// C3: el validador sobre dist/: un H1, canonical, imágenes que existen y con
// medidas (también los webp), sin shortcodes publicados como texto, datos
// estructurados válidos, noindex donde toca y sin restos del kit.
import fs from 'node:fs';
import path from 'node:path';
import { variosH1Permitidos } from './erratas.mjs';

const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const DOMINIO = `https://${site.dominio}`;
const sinIndexar = new Set((JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')).paginas_sin_indexar?.paginas ?? []).map((s) => `/${s}/`));
// Páginas con noindex en la web vieja (aviso legal y privacidad, puesto por Adapta RGPD): siguen igual.
// La política de cookies sí se indexaba y se mantiene así.
const seoViejo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
const legales = new Set(fs.readdirSync('src/content/pages').map((f) => JSON.parse(fs.readFileSync(path.join('src/content/pages', f), 'utf8'))).filter((p) => /noindex/.test(seoViejo[p.slug]?.robots || '')).map((p) => new URL(p.url).pathname));
const fallos = [], avisos = [];
const ROTAS_ORIGINAL = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8')).imagenes_externas_rotas?.urls ?? [];
const enlacesRotos = new Map();
const paginas = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? paginas(path.join(dir, e.name)) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);

const config = fs.readFileSync('astro.config.mjs', 'utf8');
if (!/trailingSlash:\s*'always'/.test(config)) fallos.push('astro.config.mjs sin trailingSlash: always');
if (!/format:\s*'directory'/.test(config)) fallos.push("astro.config.mjs sin build.format: 'directory'");
const existe = (u) => fs.existsSync(path.join('dist', decodeURI(u.split('?')[0])));

const ficheros = paginas('dist');
const rutasPublicadas = new Set(ficheros.map((f) => { const r = path.relative('dist', f).replace(/\\/g, '/'); return r === 'index.html' ? '/' : '/' + r.replace(/index\.html$/, ''); }));
for (const f of ficheros) {
  const rel = path.relative('dist', f).replace(/\\/g, '/');
  const url = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  const es404 = rel === '404.html';
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!es404 && h1 !== 1 && !(h1 > 1 && variosH1Permitidos.has(url))) fallos.push(`${rel}: ${h1} H1 (debe haber 1)`);
  const texto = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const sc = texto.match(/\[[a-z_-]+(?: [^\]]*)?\]/i);
  if (sc) avisos.push(`${rel}: posible shortcode literal ${sc[0].slice(0, 60)}`);
  if (!es404) {
    const m = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!m) fallos.push(`${rel}: sin canonical`);
    else if (m[1] !== `${DOMINIO}${url}`) fallos.push(`${rel}: canonical ${m[1]} (esperado ${DOMINIO}${url})`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (ROTAS_ORIGINAL.some((u) => m[0].includes(u))) continue; // fallo del original, conocido (fallos-original.json)
    if (!/ width="\d+"/.test(m[0]) || !/ height="\d+"/.test(m[0])) fallos.push(`${rel}: imagen sin medidas ${m[0].slice(0, 100)}`);
    const src = (m[0].match(/ src="([^"]+)"/) || [])[1] || '';
    if (/^https?:\/\//.test(src)) fallos.push(`${rel}: imagen externa ${src}`);
    else if (src && !existe(src)) fallos.push(`${rel}: falta imagen ${src}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const parte of m[1].split(',')) {
    const u = parte.trim().split(/\s+/)[0];
    if (u && !existe(u)) fallos.push(`${rel}: falta imagen webp ${u}`);
  }
  if (!es404) {
    const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    if (!bloques.length) fallos.push(`${rel}: sin datos estructurados`);
    for (const b of bloques) {
      try {
        const tipos = (JSON.parse(b)['@graph'] ?? []).map((n) => n['@type']);
        for (const t of ['Organization', 'WebSite', 'WebPage']) if (!tipos.includes(t)) fallos.push(`${rel}: falta ${t} en los datos estructurados`);
        if (rel !== 'index.html' && !tipos.includes('BreadcrumbList')) fallos.push(`${rel}: faltan las migas en los datos estructurados`);
      } catch { fallos.push(`${rel}: datos estructurados con JSON roto`); }
    }
  }
  // Enlaces internos: cada página enlazada tiene que existir (17-11-2026: había 17 destinos
  // rotos en las tarjetas, copiados del original, en unas 270 páginas cada uno)
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) {
    const u = m[1];
    if (/^\/(img|diseno|estilos)\//.test(u) || /\.\w{2,4}$/.test(u)) { if (!existe(u)) fallos.push(`${rel}: enlace a un fichero que no existe ${u}`); continue; }
    // Distinguiendo mayúsculas (en Windows /arquitectura-Barroca/ «existe»; en Netlify, no)
    let ruta; try { ruta = decodeURI(u); } catch { ruta = u; }
    if (!rutasPublicadas.has(ruta)) enlacesRotos.set(u, (enlacesRotos.get(u) ?? 0) + 1);
  }
  // Hasta la Fase 7 (site.indexar = false), todo con noindex. Después, solo las que ya lo llevaban (aviso legal y privacidad), gracias y 404.
  const sinIndice =/<meta name="robots" content="noindex/.test(html);
  const debeIndexarse = site.indexar && !es404 && !/^\/gracias\//.test(url) && !legales.has(url) && !sinIndexar.has(url);
  if (debeIndexarse && sinIndice) fallos.push(`${rel}: lleva noindex y debería indexarse`);
  if (!debeIndexarse && !sinIndice) fallos.push(`${rel}: debería llevar noindex`);
  if (/dearquitectura|contenedoresmaritimos/i.test(texto)) {
    const ref = path.join('referencia', (url.replace(/^\/|\/$/g, '') || 'index').replace(/\//g, '__') + '.html');
    if (!(fs.existsSync(ref) && /dearquitectura|contenedoresmaritimos/i.test(fs.readFileSync(ref, 'utf8')))) fallos.push(`${rel}: resto de otra web (contenedores) que no estaba en el original`);
  }
}
// Fotos de fondo y tipografías que piden los estilos: tienen que existir.
// (Diseño del 15-12-2026: public/diseno/)
const hojas = fs.readdirSync('dist/diseno').filter((f) => /\.css$/.test(f)).map((f) => `dist/diseno/${f}`);
const pedidas = new Set();
for (const h of hojas) for (const m of fs.readFileSync(h, 'utf8').matchAll(/url\(\s*['"]?((?:\/(?:img|diseno)|fuentes)\/[^'")?#]+)/g)) pedidas.add(m[1].startsWith('/') ? m[1] : `/diseno/${m[1]}`);
for (const u of pedidas) if (!existe(u)) fallos.push(`estilos: falta ${u}`);

// Etiquetas de país (hreflang, 15-12-2026): la portada y las 15 páginas de país se citan entre sí, todas con la misma lista,
// incluida ella misma, y ninguna otra página lleva etiquetas.
const hreflang = new Map();
for (const f of ficheros) {
  const l = [...fs.readFileSync(f, 'utf8').matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `${m[1]} ${m[2]}`);
  const r = path.relative('dist', f).replace(/\\/g, '/');
  if (l.length) hreflang.set(`${DOMINIO}/${r.replace(/index\.html$/, '')}`, l);
}
const juegos = new Set([...hreflang.values()].map((l) => l.join('|')));
if (hreflang.size !== 16 || juegos.size !== 1) fallos.push(`hreflang: ${hreflang.size} páginas con etiquetas de país (deben ser 16) y ${juegos.size} listas distintas (debe ser 1)`);
for (const e of [...hreflang.values()][0] ?? []) if (!hreflang.has(e.split(' ')[1])) fallos.push(`hreflang: ${e} no es una página con etiquetas de país`);

// Lanzamiento (Fase 7): robots.txt con el mapa solo cuando se indexa; y nunca indexar
// sin analítica ni anuncios (en contenedoresmaritimos se lanzó sin analítica).
const robots = fs.existsSync('dist/robots.txt') ? fs.readFileSync('dist/robots.txt', 'utf8') : '';
if (!robots) fallos.push('falta robots.txt');
if (/^Disallow:\s*\/\s*$/m.test(robots.split(/User-agent: AdsBot/)[0])) fallos.push('robots.txt bloquea toda la web');
const conMapa = robots.includes(`Sitemap: ${DOMINIO}/sitemap.xml`);
if (site.indexar && !conMapa) fallos.push('robots.txt sin la línea del sitemap');
if (!site.indexar && conMapa) fallos.push('robots.txt anuncia el sitemap antes del lanzamiento');
const portada = fs.readFileSync('dist/index.html', 'utf8');
if (site.indexar) {
  if (!portada.includes(`gtag/js?id=${site.analytics.confirmados.ga4}`)) fallos.push('se indexa sin GA4 (pasar analytics.confirmados.ga4 a analytics.ga4)');
  if (!portada.includes(`client=${site.analytics.confirmados.adsense}`)) fallos.push('se indexa sin AdSense (pasar analytics.confirmados.adsense a analytics.adsense)');
}
const adsTxt = fs.existsSync('dist/ads.txt') ? fs.readFileSync('dist/ads.txt', 'utf8') : '';
if (!adsTxt.includes(site.analytics.confirmados.adsense.replace(/^ca-/, ''))) fallos.push('ads.txt no tiene la cuenta de AdSense');

for (const [u, n] of enlacesRotos) fallos.push(`enlace a una página que no existe: ${u} (en ${n} páginas)`);
// Páginas nuevas (src/data/nuevas): título de 60 letras como mucho y descripción de 160, para que Google no los corte
if (fs.existsSync('src/data/nuevas')) for (const f of fs.readdirSync('src/data/nuevas').filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join('src/data/nuevas', f), 'utf8'));
  if ((d.titulo_seo || '').length > 60) fallos.push(`${f}: título de ${d.titulo_seo.length} letras (máximo 60)`);
  if ((d.descripcion || '').length > 160) fallos.push(`${f}: descripción de ${d.descripcion.length} letras (máximo 160)`);
}
// Páginas nuevas de lugares (src/data/lugares): mismos límites, y ningún título, descripción o párrafo propio repetido
const vistos = new Map();
if (fs.existsSync('src/data/lugares')) for (const f of fs.readdirSync('src/data/lugares')) for (const l of JSON.parse(fs.readFileSync(path.join('src/data/lugares', f), 'utf8'))) {
  const ruta = path.join('src/content/nuevas', `${l.slug}.json`);
  if (!fs.existsSync(ruta)) { fallos.push(`${l.slug}: falta generar la página (npm run lugares-nuevos)`); continue; }
  const d = JSON.parse(fs.readFileSync(ruta, 'utf8'));
  if (d.titulo_seo.length > 60) fallos.push(`${l.slug}: título de ${d.titulo_seo.length} letras (máximo 60)`);
  if (d.meta_description.length > 155) fallos.push(`${l.slug}: descripción de ${d.meta_description.length} letras (máximo 155)`);
  for (const t of [d.titulo_seo, ...Object.entries(l).filter(([k, v]) => typeof v === 'string' && v.length > 60 && k !== 'origen').map(([, v]) => v), ...l.faq.map((x) => x[1])]) {
    if (vistos.has(t)) fallos.push(`${l.slug}: texto repetido de ${vistos.get(t)}: ${t.slice(0, 60)}`);
    vistos.set(t, l.slug);
  }
}
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/validador.json', JSON.stringify({ paginas: ficheros.length, fallos, avisos }, null, 1));
console.log(`Validador: ${ficheros.length} páginas, ${fallos.length} fallos, ${avisos.length} avisos`);
fallos.slice(0, 15).forEach((x) => console.log('  FALLO ' + x));
avisos.slice(0, 5).forEach((x) => console.log('  AVISO ' + x));
process.exit(fallos.length ? 1 : 0);
