// Fase 2: la «Tabla de Contenidos» que pinta el plugin Easy Table of Contents en la web viva
// (no está en el XML). De referencia/<slug>.html saca, por página:
//   widget: data-id del bloque de texto de Elementor al que el plugin la añade al final;
//   titulo: el texto de cabecera («Tabla de Contenidos»);
//   items: [{ id, texto, nivel }] en orden (id = ancla que el plugin pone en cada titular).
// → src/data/indices.json. Se pinta igual (mismos textos, anclas y orden) en Widget.astro.
import fs from 'node:fs';

const dec = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;|&#038;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const salida = { _nota: 'Tabla de contenidos del plugin Easy TOC sacada de la web viva (referencia/). La rehace scripts/indices-desde-referencia.mjs.' };
let n = 0;
for (const f of fs.readdirSync('referencia').sort()) {
  const h = fs.readFileSync(`referencia/${f}`, 'utf8');
  const i = h.indexOf('<div id="ez-toc-container"');
  if (i < 0) continue;
  const fin = h.indexOf('</nav></div>', i);
  const caja = h.slice(i, fin);
  // El widget de texto que la contiene: el último data-id de widget antes de la caja
  const antes = h.slice(0, i);
  const ids = [...antes.matchAll(/elementor-widget-text-editor" data-id="([0-9a-f]+)"|data-id="([0-9a-f]+)" data-element_type="widget"[^>]*data-widget_type="text-editor/g)];
  const widget = ids.length ? (ids.at(-1)[1] || ids.at(-1)[2]) : (antes.match(/data-id="([0-9a-f]+)"[^>]*data-widget_type="text-editor\.default"(?![\s\S]*data-widget_type=)/) || [])[1];
  const titulo = dec((caja.match(/<p class="ez-toc-title"[^>]*>([\s\S]*?)<\/p>/) || [])[1]);
  const items = [...caja.matchAll(/<li class='[^']*ez-toc-heading-level-(\d)'[^>]*><a class="ez-toc-link[^"]*" href="#([^"]+)"\s*>([\s\S]*?)<\/a>/g)]
    .map((m) => ({ id: m[2], texto: dec(m[3]), nivel: +m[1] }));
  salida[f.replace(/\.html$/, '')] = { widget, titulo, items };
  n++;
}
fs.writeFileSync('src/data/indices.json', JSON.stringify(salida, null, 1) + '\n');
const sinWidget = Object.entries(salida).filter(([k, v]) => k[0] !== '_' && !v.widget).map(([k]) => k);
console.log(`Índices: ${n} páginas · sin widget localizado: ${sinWidget.join(', ') || 'ninguna'}`);
