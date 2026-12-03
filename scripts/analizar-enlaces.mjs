// Análisis del enlazado interno sobre dist/ (lo que se publicaría): enlaces por zona
// (menú, contenido, pie), páginas huérfanas, profundidad desde la portada, textos de los
// enlaces, reparto de fuerza (PageRank interno) y cruce con Search Console.
// Uso: npm run build && node scripts/analizar-enlaces.mjs  →  informes/enlazado.json
import fs from 'node:fs';
import path from 'node:path';

const DOM = /^https?:\/\/(?:www\.)?casacontainer\.info/i;
const paginas = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? paginas(path.join(dir, e.name)) : e.name === 'index.html' ? [path.join(dir, e.name)] : []);
const rutaDe = (f) => { const r = path.relative('dist', f).replace(/\\/g, '/'); return r === 'index.html' ? '/' : '/' + r.replace(/index\.html$/, ''); };
const texto = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const norm = (u) => { try { u = decodeURI(u); } catch {} return u.replace(DOM, '').split('#')[0].split('?')[0] || '/'; };

const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
const noindex = new Set(Object.entries(seo).filter(([, v]) => /noindex/.test(v.robots || '')).map(([k]) => (k === 'index' ? '/' : `/${k}/`)));

const P = {};
for (const f of paginas('dist')) {
  const ruta = rutaDe(f);
  if (ruta === '/404/' || /^\/gracias\//.test(ruta)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const iMain = html.indexOf('<main id="main"'), iFoot = html.indexOf('<footer id="footer"');
  const zonas = { menu: html.slice(0, iMain), contenido: html.slice(iMain, iFoot), pie: html.slice(iFoot) };
  const enl = [];
  for (const [zona, h] of Object.entries(zonas)) {
    // El menú del móvil repite el de ordenador: solo se cuenta una vez
    const hh = zona === 'menu' ? h.replace(/<div id="mobile-dropdown"[\s\S]*$/, '') : h;
    for (const m of hh.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
      const href = (m[1].match(/href="([^"]*)"/) || [])[1];
      if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) continue;
      const externo = /^https?:\/\//i.test(href) && !DOM.test(href);
      if (/\.(jpe?g|png|webp|gif|pdf|svg)$/i.test(href)) continue;
      const alt = (m[2].match(/alt="([^"]*)"/) || [])[1];
      enl.push({ zona, a: externo ? href : norm(href), externo, nofollow: /nofollow/.test(m[1]), ancla: texto(m[2]) || (alt ? `[foto] ${alt}` : '[sin texto]') });
    }
  }
  const h1 = texto((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  const palabras = texto(zonas.contenido.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')).split(' ').length;
  P[ruta] = { enl, h1, palabras };
}
const rutas = Object.keys(P);
const existe = new Set(rutas);

// Entrantes por zona (cada página enlazante cuenta una vez)
const entr = Object.fromEntries(rutas.map((r) => [r, { menu: new Set(), contenido: new Set(), pie: new Set(), anclas: {} }]));
const rotos = {};
for (const [r, p] of Object.entries(P)) for (const e of p.enl) {
  if (e.externo) continue;
  if (!existe.has(e.a)) { if (!/^\/(img|original)\//.test(e.a)) (rotos[e.a] ??= new Set()).add(r); continue; }
  if (e.a === r) continue;
  entr[e.a][e.zona].add(r);
  if (e.zona === 'contenido') entr[e.a].anclas[e.ancla.toLowerCase()] = (entr[e.a].anclas[e.ancla.toLowerCase()] || 0) + 1;
}

// Profundidad (clics desde la portada) y PageRank interno (enlaces únicos por página)
const salientes = Object.fromEntries(rutas.map((r) => [r, [...new Set(P[r].enl.filter((e) => !e.externo && existe.has(e.a) && e.a !== r).map((e) => e.a))]]));
const prof = { '/': 0 }; let cola = ['/'];
while (cola.length) { const sig = []; for (const r of cola) for (const d of salientes[r]) if (!(d in prof)) { prof[d] = prof[r] + 1; sig.push(d); } cola = sig; }
const profSoloContenido = { '/': 0 }; cola = ['/'];
const salCont = Object.fromEntries(rutas.map((r) => [r, [...new Set(P[r].enl.filter((e) => e.zona === 'contenido' && !e.externo && existe.has(e.a) && e.a !== r).map((e) => e.a))]]));
while (cola.length) { const sig = []; for (const r of cola) for (const d of salCont[r]) if (!(d in profSoloContenido)) { profSoloContenido[d] = profSoloContenido[r] + 1; sig.push(d); } cola = sig; }
let pr = Object.fromEntries(rutas.map((r) => [r, 1 / rutas.length]));
for (let it = 0; it < 50; it++) {
  const n = Object.fromEntries(rutas.map((r) => [r, 0.15 / rutas.length]));
  for (const r of rutas) { const s = salientes[r]; if (!s.length) { for (const x of rutas) n[x] += 0.85 * pr[r] / rutas.length; continue; } for (const d of s) n[d] += 0.85 * pr[r] / s.length; }
  pr = n;
}
const maxPr = Math.max(...Object.values(pr));

// Search Console (3 meses)
const sc = {};
for (const l of fs.readFileSync('origen/sc/Páginas.csv', 'utf8').trim().split(/\r?\n/).slice(1)) { const [u, c, i, , pos] = l.split(','); const k = norm(u); const x = (sc[k] ??= { clics: 0, impresiones: 0, posicion: null, _p: 0 }); x.clics += +c; x.impresiones += +i; x._p += +pos * +i; x.posicion = x.impresiones ? +(x._p / x.impresiones).toFixed(1) : null; }
for (const x of Object.values(sc)) delete x._p; // Search Console separa los anclajes (#apartado) de cada página: se suman

const filas = rutas.map((r) => ({
  ruta: r, h1: P[r].h1, palabras: P[r].palabras,
  salientes_unicos: salientes[r].length,
  salientes_contenido: new Set(P[r].enl.filter((e) => e.zona === 'contenido' && !e.externo).map((e) => e.a)).size,
  externos: P[r].enl.filter((e) => e.externo).length,
  entrantes_menu: entr[r].menu.size, entrantes_contenido: entr[r].contenido.size, entrantes_pie: entr[r].pie.size,
  profundidad: prof[r] ?? null, profundidad_solo_contenido: profSoloContenido[r] ?? null,
  fuerza: +(pr[r] / maxPr * 100).toFixed(1),
  anclas_entrantes: Object.entries(entr[r].anclas).sort((a, b) => b[1] - a[1]).slice(0, 6),
  noindex: noindex.has(r), ...(sc[r] || { clics: 0, impresiones: 0, posicion: null }),
}));

// Textos de enlace genéricos y el mismo texto apuntando a destinos distintos
const genericos = /^(aqu[ií]|enlace|clic|haz clic aqu[ií]|ver m[aá]s|m[aá]s|leer m[aá]s|click|link|\[sin texto\])$/i;
const porAncla = {}; let nGen = 0; const genEj = {};
for (const [r, p] of Object.entries(P)) for (const e of p.enl) if (e.zona === 'contenido' && !e.externo && existe.has(e.a)) {
  const k = e.ancla.toLowerCase(); (porAncla[k] ??= new Set()).add(e.a);
  if (genericos.test(e.ancla.trim())) { nGen++; genEj[e.ancla] = (genEj[e.ancla] || 0) + 1; }
}
const anclaVariosDestinos = Object.entries(porAncla).filter(([k, s]) => s.size > 1 && k.length > 3 && !k.startsWith('[foto]')).map(([k, s]) => [k, s.size, [...s].slice(0, 5)]).sort((a, b) => b[1] - a[1]).slice(0, 25);

const home = P['/'];
const homeSal = { total: home.enl.length, unicos: salientes['/'].length, menu: new Set(home.enl.filter((e) => e.zona === 'menu' && !e.externo).map((e) => e.a)).size, contenido: new Set(home.enl.filter((e) => e.zona === 'contenido' && !e.externo).map((e) => e.a)).size, pie: new Set(home.enl.filter((e) => e.zona === 'pie' && !e.externo).map((e) => e.a)).size, externos: home.enl.filter((e) => e.externo).map((e) => e.a) };
const homeContenido = home.enl.filter((e) => e.zona === 'contenido' && !e.externo).map((e) => `${e.a} «${e.ancla}»`);
const aHome = { ...Object.fromEntries(Object.entries(entr['/']).filter(([k]) => k !== 'anclas').map(([k, v]) => [k, v.size])), anclas: Object.entries(entr['/'].anclas).sort((a, b) => b[1] - a[1]) };
const anclasMenuHome = {}; for (const p of Object.values(P)) for (const e of p.enl) if (e.a === '/' && e.zona !== 'contenido') anclasMenuHome[`${e.zona}: ${e.ancla}`] = (anclasMenuHome[`${e.zona}: ${e.ancla}`] || 0) + 1;

const res = {
  paginas: rutas.length,
  rotos: Object.fromEntries(Object.entries(rotos).map(([k, v]) => [k, v.size])),
  huerfanas_sin_ningun_enlace: filas.filter((f) => f.ruta !== '/' && !f.entrantes_menu && !f.entrantes_contenido && !f.entrantes_pie).map((f) => f.ruta),
  solo_por_menu: filas.filter((f) => f.ruta !== '/' && !f.entrantes_contenido && !f.noindex).map((f) => f.ruta),
  inalcanzables_desde_portada: filas.filter((f) => f.profundidad === null).map((f) => f.ruta),
  profundidad: Object.entries(filas.reduce((a, f) => (a[f.profundidad ?? 'nunca'] = (a[f.profundidad ?? 'nunca'] || 0) + 1, a), {})),
  profundidad_solo_contenido: Object.entries(filas.reduce((a, f) => (a[f.profundidad_solo_contenido ?? 'nunca'] = (a[f.profundidad_solo_contenido ?? 'nunca'] || 0) + 1, a), {})),
  enlaces_genericos: { total: nGen, ejemplos: genEj },
  mismo_texto_varios_destinos: anclaVariosDestinos,
  portada: { salientes: homeSal, enlaces_de_contenido: homeContenido, entrantes: aHome, textos_hacia_portada_menu_pie: anclasMenuHome, fuerza: filas.find((f) => f.ruta === '/').fuerza },
  enlaces_a_noindex: filas.filter((f) => f.noindex).map((f) => ({ ruta: f.ruta, entrantes: f.entrantes_menu + f.entrantes_contenido + f.entrantes_pie })),
  filas: filas.sort((a, b) => b.fuerza - a.fuerza),
};
fs.writeFileSync('informes/enlazado.json', JSON.stringify(res, null, 1));
console.log(`Enlazado: ${rutas.length} páginas, ${Object.keys(rotos).length} destinos rotos, ${res.huerfanas_sin_ningun_enlace.length} huérfanas, ${res.solo_por_menu.length} solo por menú, ${res.inalcanzables_desde_portada.length} inalcanzables desde la portada`);
