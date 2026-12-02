// Tabla de contenidos del original (plugin Easy Table of Contents), con los mismos textos,
// anclas y anidado (src/data/indices.json, sacado de la web viva). Plegada al entrar, como en WordPress:
// <details> funciona sin JavaScript.
import indices from '../data/indices.json';

type Item = { id: string; texto: string; nivel: number };
const datos = indices as unknown as Record<string, { widget: string; titulo: string; items: Item[] }>;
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
  return `<details id="ez-toc-container" class="indice"><summary class="ez-toc-title">${esc(d.titulo || 'Tabla de Contenidos')}</summary><nav aria-label="${esc(d.titulo || 'Tabla de Contenidos')}"><ul class="ez-toc-list ez-toc-list-level-1">${html}</ul></nav></details>`;
}

const anclas = new Map<string, Map<string, string>>();
export function anclaDe(pagina: string, texto: string): string {
  const d = datos[pagina];
  if (!d) return '';
  if (!anclas.has(pagina)) anclas.set(pagina, new Map(d.items.map((i) => [norm(i.texto), i.id])));
  const id = anclas.get(pagina)!.get(norm(texto));
  return id ? `<span class="ez-toc-section" id="${esc(id)}"></span>` : '';
}
