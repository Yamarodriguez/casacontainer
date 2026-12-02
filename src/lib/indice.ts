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
  // Mismo marcado que el plugin (sus estilos originales lo pintan igual): recuadro con el título y el
  // botón de abrir a la derecha; la lista, cerrada al entrar. /original/web.js abre y cierra.
  const titulo = esc(d.titulo || 'Tabla de Contenidos');
  const iconos = '<svg style="fill: #0369b7;color:#0369b7" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6H4v2h2V6zm14 0H8v2h12V6zM4 11h2v2H4v-2zm16 0H8v2h12v-2zM4 16h2v2H4v-2zm16 0H8v2h12v-2z" fill="currentColor"></path></svg><svg style="fill: #0369b7;color:#0369b7" xmlns="http://www.w3.org/2000/svg" width="10px" height="10px" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.2 9.3l-6.2-6.3-6.2 6.3c-.2.2-.3.4-.3.7s.1.5.3.7c.2.2.4.3.7.3h11c.3 0 .5-.1.7-.3.2-.2.3-.5.3-.7s-.1-.5-.3-.7zM5.8 14.7l6.2 6.3 6.2-6.3c.2-.2.3-.5.3-.7s-.1-.5-.3-.7c-.2-.2-.4-.3-.7-.3h-11c-.3 0-.5.1-.7.3-.2.2-.3.5-.3.7s.1.5.3.7z"/></svg>';
  return `<div id="ez-toc-container" class="ez-toc-v2_0_91 ez-toc-wrap-center counter-hierarchy ez-toc-counter ez-toc-custom ez-toc-container-direction"><div class="ez-toc-title-container"><p class="ez-toc-title" style="cursor:inherit">${titulo}</p><span class="ez-toc-title-toggle"><a href="#" class="ez-toc-pull-right ez-toc-btn ez-toc-btn-xs ez-toc-btn-default ez-toc-toggle" aria-label="Alternar tabla de contenidos" aria-expanded="false"><span class="ez-toc-js-icon-con"><span class="ez-toc-icon-toggle-span">${iconos}</span></span></a></span></div><nav aria-label="${titulo}"><ul class="ez-toc-list ez-toc-list-level-1 eztoc-toggle-hide-by-default">${html}</ul></nav></div>`;
}

const anclas = new Map<string, Map<string, string>>();
export function anclaDe(pagina: string, texto: string): string {
  const d = datos[pagina];
  if (!d) return '';
  if (!anclas.has(pagina)) anclas.set(pagina, new Map(d.items.map((i) => [norm(i.texto), i.id])));
  const id = anclas.get(pagina)!.get(norm(texto));
  return id ? `<span class="ez-toc-section" id="${esc(id)}"></span>` : '';
}
