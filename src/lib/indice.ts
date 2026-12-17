// Tabla de contenidos del original (plugin Easy Table of Contents), con los mismos textos,
// anclas y anidado (src/data/indices.json, sacado de la web viva). Plegada al entrar, como en WordPress:
// <details> funciona sin JavaScript.
import indices from '../data/indices.json';
// Las de las páginas nuevas de lugares las genera scripts/lugares-nuevos.mjs.
import nuevos from '../data/indices-nuevos.json';
// Las de precios y permisos por país, scripts/temas-pais.mjs.
import temas from '../data/indices-temas.json';
import cambios from '../data/cambios-aprobados.json';

type Item = { id: string; texto: string; nivel: number };
const originales = { ...indices, ...nuevos, ...temas } as unknown as Record<string, { widget: string; titulo: string; items: Item[] }>;
// Sin los apartados de otros países que ya no están (cambios-aprobados.json → paises_final); en la
// portada, ese apartado pasa a ser el de España y conserva su ancla.
const finales = (cambios as any).paises_final;
const datos = Object.fromEntries(Object.entries(originales).map(([p, d]) => [p, !finales?.activo || !finales.quitar[p] ? d : {
  ...d,
  items: d.items.filter((i) => !/en otros paises/i.test(i.texto)).map((i) => (p === 'index' && /contenedores paises$/i.test(i.texto) ? { ...i, texto: finales.portada.texto } : i)),
}]));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const norm = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

export function indiceDe(pagina: string, widget: string): string {
  const d = datos[pagina];
  if (!d || d.widget !== widget || !d.items.length) return '';
  // Anidado como el plugin: cada nivel más profundo, en una <ul> dentro del <li> anterior
  const base = Math.min(...d.items.map((i) => i.nivel));
  let html = '', nivel = base, abierto = false;
  for (const it of d.items) {
    if (it.nivel > nivel) { for (; nivel < it.nivel; nivel++) html += `<ul class="ez-toc-list-level-${nivel + 1}">`; }
    else { if (abierto) html += '</li>'; for (; nivel > it.nivel; nivel--) html += '</ul></li>'; }
    html += `<li class="ez-toc-heading-level-${it.nivel}"><a class="ez-toc-link" href="#${esc(it.id)}">${esc(it.texto)}</a>`;
    abierto = true;
  }
  if (abierto) html += '</li>';
  for (; nivel > base; nivel--) html += '</ul></li>';
  const titulo = esc(d.titulo || 'Tabla de Contenidos');
  return `<details class="indice"><summary>${titulo}</summary><nav aria-label="${titulo}"><ul>${html}</ul></nav></details>`;
}

const anclas = new Map<string, Map<string, string>>();
export function anclaDe(pagina: string, texto: string): string {
  const d = datos[pagina];
  if (!d) return '';
  if (!anclas.has(pagina)) anclas.set(pagina, new Map(d.items.map((i) => [norm(i.texto), i.id])));
  const id = anclas.get(pagina)!.get(norm(texto));
  return id ? `<span class="ez-toc-section" id="${esc(id)}"></span>` : '';
}
