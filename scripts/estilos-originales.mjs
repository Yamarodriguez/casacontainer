// Diseño «como la web de ahora» (pedido por el usuario el 02-12-2026: «está más feo que la
// verdadera»): se usan los estilos ORIGINALES de WordPress tal cual (tema OceanWP, Elementor,
// sus plugins, las fuentes y el CSS de cada página), sin pasarlos por la paleta nueva.
// Entrada: estilos-wordpress/ (bajado en la Fase 1) · Salida: public/original/
//   original.css        todas las hojas generales, en el mismo orden que la web viva
//   post-<id>.css       la hoja de Elementor de cada página, completa
//   <ruta>/fuente.woff2 fuentes e iconos, en la misma ruta relativa que en WordPress
// Solo cambian las direcciones: wp-content/uploads/AAAA/MM → /img/, el resto → /original/.
import fs from 'node:fs';
import path from 'node:path';

const ORIGEN = 'estilos-wordpress';
const DESTINO = 'public/original';

// Mismo orden que en la portada viva (referencia/index.html). Se dejan fuera las que no se
// usan en la web nueva: buscador Ajax Search Lite (no hay buscador), Content Views (sus
// listas salían vacías) y el Font Awesome de Elementor (los iconos de Elementor van en SVG).
const HOJAS = [
  'includes/css/dist/block-library/style.min.css',
  'plugins/contact-form-7/includes/css/styles.css',
  'plugins/easy-table-of-contents/assets/css/screen.min.css',
  'themes/oceanwp/assets/fonts/fontawesome/css/all.min.css',
  'themes/oceanwp/assets/css/third/simple-line-icons.min.css',
  'themes/oceanwp/assets/css/style.min.css',
  'plugins/elementor/assets/lib/eicons/css/elementor-icons.min.css',
  'plugins/elementor/assets/css/frontend.min.css',
  'uploads/elementor/css/post-10.css', // ajustes generales de Elementor (kit)
  'plugins/elementor/assets/css/widget-heading.min.css',
  'plugins/elementor/assets/css/widget-image.min.css',
  'plugins/elementor/assets/css/widget-spacer.min.css',
  'plugins/elementor/assets/css/widget-divider.min.css',
  'plugins/elementor/assets/css/widget-toggle.min.css',
  'plugins/elementor/assets/css/widget-tabs.min.css',
  'plugins/elementor/assets/css/widget-image-gallery.min.css',
  'plugins/elementor/assets/css/widget-video.min.css',
  'plugins/elementor/assets/css/widget-google_maps.min.css',
  'plugins/essential-addons-for-elementor-lite/assets/front-end/css/view/general.min.css',
  'plugins/ocean-extra/assets/css/widgets.css',
  'uploads/elementor/google-fonts/css/roboto.css',
  'uploads/elementor/google-fonts/css/robotoslab.css',
  'uploads/elementor/google-fonts/css/aboreto.css',
  'uploads/elementor/google-fonts/css/quicksand.css',
  'uploads/elementor/google-fonts/css/akshar.css',
  'uploads/elementor/google-fonts/css/abel.css',
  'uploads/elementor/google-fonts/css/robotocondensed.css',
  'en-linea.css', // estilos que WordPress escribía dentro de la página (colores del tema, fondo…)
];

// Direcciones de una hoja: absolutas de la web vieja o relativas a la propia hoja
function direcciones(css, rel) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (todo, q, u) => {
    if (/^(data:|#)/.test(u)) return todo;
    let ruta = u.replace(/^https?:\/\/(www\.)?casacontainer\.info/, '');
    if (/^https?:/.test(ruta)) return todo;
    if (ruta.startsWith('/img/')) return `url(${ruta})`;
    if (!ruta.startsWith('/')) ruta = '/wp-content/' + path.posix.join(path.posix.dirname(rel), ruta);
    ruta = ruta.split(/[?#]/)[0] + (ruta.match(/#.*$/)?.[0] ?? '');
    const fotos = ruta.match(/^\/wp-content\/uploads\/(\d{4}\/\d{2}\/.+)$/);
    if (fotos) return `url(/img/${fotos[1]})`;
    const m = ruta.match(/^\/wp-(content|includes)\/(.+)$/);
    if (!m) return todo;
    return `url(/original/${m[1] === 'includes' ? 'includes/' : ''}${m[2]})`;
  });
}

// Fase 6 (velocidad): las fotos de fondo (JPG de WordPress) pesan mucho. Sin cambiar cómo se ven:
// - en ordenador, su versión webp grande cuando pesa menos que el JPG (las hace medidas-imagenes.mjs);
// - en el móvil (hasta 767 px), la webp de 800 px de ancho, que basta para la pantalla.
const pesa = (r) => { try { return fs.statSync(path.join('public', r)).size; } catch { return 0; } };
const webpGrande = (jpg) => {
  const base = jpg.replace(/\.(jpe?g|png)$/i, '');
  const dir = path.join('public', path.posix.dirname(base));
  const nombre = path.posix.basename(base);
  let mejor = null;
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const n = f.match(new RegExp(`^${nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)\\.webp$`))?.[1];
    if (n && +n > 800 && (!mejor || +n > mejor.n)) mejor = { n: +n, ruta: `${path.posix.dirname(base)}/${f}` };
  }
  return mejor?.ruta;
};
let fondosAligerados = 0;
function fondosLigeros(css) {
  const movil = [];
  const nuevo = css.replace(/([^{}]+)\{([^{}]*background-image:\s*url\((\/img\/[^)]+\.(?:jpe?g|png))\)[^{}]*)\}/gi, (todo, sel, cuerpo, jpg) => {
    const p800 = jpg.replace(/\.(jpe?g|png)$/i, '-800.webp');
    if (pesa(p800)) movil.push(`${sel.trim()}{background-image:url(${p800})}`);
    const grande = webpGrande(jpg);
    fondosAligerados++;
    return grande && pesa(grande) < pesa(jpg) ? `${sel}{${cuerpo.replace(jpg, grande)}}` : todo;
  });
  return movil.length ? `${nuevo}\n@media (max-width:767px){${movil.join('')}}\n` : nuevo;
}

// Se rehace todo menos lo escrito a mano: puente.css (lo que la web nueva añade o cambia
// encima de los estilos originales) y web.js (menús, pestañas, desplegables…)
const PROPIOS = new Set(['puente.css', 'mejoras.css', 'web.js']);
fs.mkdirSync(DESTINO, { recursive: true });
for (const e of fs.readdirSync(DESTINO)) if (!PROPIOS.has(e)) fs.rmSync(path.join(DESTINO, e), { recursive: true, force: true });

// 1) Hojas generales, juntas y en orden
const faltan = [];
let total = '';
for (const rel of HOJAS) {
  const f = path.join(ORIGEN, rel);
  if (!fs.existsSync(f)) { faltan.push(rel); continue; }
  total += `/* ${rel} */\n${direcciones(fs.readFileSync(f, 'utf8'), rel)}\n`;
}
// El paisaje de fondo solo se ve a los lados de la página, a partir de 960 px (debajo, la página ocupa todo el ancho): en pantallas menores no se descarga
total = fondosLigeros(total) + '\n@media (max-width:959px){body.boxed-layout{background-image:none}}\n';
fs.writeFileSync(path.join(DESTINO, 'original.css'), total);

// 2) Hoja de cada página
let paginas = 0;
const dirPost = path.join(ORIGEN, 'uploads/elementor/css');
for (const f of fs.readdirSync(dirPost).filter((x) => /^post-\d+\.css$/.test(x) && x !== 'post-10.css')) {
  fs.writeFileSync(path.join(DESTINO, f), fondosLigeros(direcciones(fs.readFileSync(path.join(dirPost, f), 'utf8'), `uploads/elementor/css/${f}`)));
  paginas++;
}

// 3) Fuentes e iconos (todo lo que no es CSS), en su misma ruta
let ficheros = 0;
const copiar = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { copiar(f); continue; }
    if (/\.(css|html?|php|js)$/i.test(e.name)) continue;
    const rel = path.relative(ORIGEN, f);
    const destino = path.join(DESTINO, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(f, destino);
    ficheros++;
  }
};
copiar(ORIGEN);

// Direcciones que apuntan a ficheros que no hay (para saberlo, no para parar: las fuentes
// de alfabetos que no se usan nunca se piden)
const rotas = new Set();
for (const m of total.matchAll(/url\((\/original\/[^)#?]+)/g)) if (!fs.existsSync(path.join('public', m[1]))) rotas.add(m[1]);
const fuentesRotas = [...rotas].filter((r) => /google-fonts/.test(r)).length;
console.log(`Fotos de fondo aligeradas: ${fondosAligerados}`);
console.log(`Estilos originales: ${HOJAS.length - faltan.length} hojas generales (${Math.round(total.length / 1024)} KB), ${paginas} de página, ${ficheros} fuentes e iconos`);
if (faltan.length) console.log('  Faltan:', faltan.join(', '));
console.log(`  Direcciones sin fichero: ${rotas.size} (${fuentesRotas} de fuentes de otros alfabetos)`);
[...rotas].filter((r) => !/google-fonts/.test(r)).slice(0, 10).forEach((r) => console.log('   ', r));
