// Cambios del original aprobados por Yama (src/data/fallos-original.json).
// Los comprobadores los aplican al original antes de comparar, para que un
// cambio pedido no cuente como fallo. De momento no hay ninguno aprobado.
import fs from 'node:fs';

export const fallos = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8'));

// HTML del original con los cambios ya aplicados.
// Las fotos que ya no existen en el servidor no se pintan en la nueva (ver fotos_que_no_existen).
const fotosRotas = new Set((fallos.fotos_que_no_existen?.fotos ?? []).map((f) => f.split('/').pop()));
const nombre = (src) => decodeURI(src.split('?')[0].split('/').pop()).replace(/-\d+x\d+(?=\.\w+$)/, '');
// El botón del índice (Easy TOC) lleva un «Toggle» oculto en inglés: no es contenido.
export const aplicarErratas = (html) => html.replace(/<span class="eztoc-hide"[^>]*>Toggle<\/span>/g, '').replace(/<img\b[^>]*>/gi, (m) => (fotosRotas.has(nombre((m.match(/\ssrc="([^"]+)"/i) || [])[1] || '')) ? '' : m));

// Cambios aprobados por Yama (src/data/cambios-aprobados.json), aplicados al original
// para comparar: los botones rotos llevan a su nueva página y los textos quitados
// (código pegado por error) desaparecen también del original.
import { corregirNombres, corregirFotosHtml, corregirEncabezadosHtml, quitarRestos } from './textos-aprobados.mjs';
const CAMBIOS = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8'));
const rotos = Object.entries(CAMBIOS.enlaces_rotos?.cambios ?? {});
const quitados = CAMBIOS.quitar_textos?.bloques ?? [];
// Final de las páginas sin los enlaces a otros países (aprobado el 15-12-2026, paises_final): lo mismo
// que hace src/lib/paises-final.ts en la web nueva, aplicado al original. Solo quita esas secciones,
// su línea de la tabla de contenidos y, en la portada, las pestañas que no son la de España.
const FINAL = CAMBIOS.paises_final;
const sinElemento = (h, i) => { // quita el elemento <div> o <section> que empieza en i, con todo lo de dentro
  const tag = h.slice(i).match(/^<(div|section)\b/)[1];
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g'); re.lastIndex = i;
  let n = 0, m; while ((m = re.exec(h))) { n += m[1] ? -1 : 1; if (!n) return h.slice(0, i) + h.slice(re.lastIndex); }
  throw new Error('paises_final: elemento sin cerrar en el original');
};
const inicioDe = (h, re) => { const m = h.match(re); return m ? m.index : -1; };
export const quitarPaises = (html, slug) => {
  const ruta = slug || 'index';
  if (!FINAL?.activo || !FINAL.quitar[ruta]) return html;
  let h = html;
  for (const id of FINAL.quitar[ruta]) {
    const i = inicioDe(h, new RegExp(`<section\\b[^>]*data-id="${id}"`));
    if (i < 0) throw new Error(`paises_final: ${ruta} no tiene la sección ${id}`);
    h = sinElemento(h, i);
  }
  h = h.replace(/<li\b[^>]*><a\b[^>]*class="ez-toc-link[^>]*>[^<]*en otros Paises<\/a><\/li>/gi, '');
  if (ruta !== 'index') return h;
  h = h.replace(/(<(?:h2|a)\b[^>]*>(?:<span[^>]*><\/span>)?)[^<]*contenedores Paises(?=<)/gi, `$1${FINAL.portada.texto}`);
  const num = h.match(new RegExp(`class="elementor-tab-title elementor-tab-desktop-title"[^>]*data-tab="(\\d+)"[^>]*>\\s*${FINAL.portada.dejar}\\s*<`))?.[1];
  if (!num) throw new Error('paises_final: no encuentro la pestaña de España en el original');
  for (;;) {
    const i = [...h.matchAll(/<div\b[^>]*class="elementor-tab-(?:title elementor-tab-(?:desktop|mobile)-title|content elementor-clearfix)"[^>]*data-tab="(\d+)"/g)].find((m) => m[1] !== num)?.index;
    if (i === undefined) return h;
    h = sinElemento(h, i);
  }
};
const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const aplicarCambios = (html, slug) => {
  let h = quitarPaises(quitarRestos(corregirEncabezadosHtml(corregirFotosHtml(corregirNombres(html)))), slug);
  for (const [de, a] of rotos) h = h.split(`casacontainer.info${de}"`).join(`casacontainer.info${a}"`);
  for (const q of quitados.filter((x) => x.pagina === slug)) h = h.replace(new RegExp(`<h1>\\s*${escapar(q.empieza)}\\s*</h1>`, 'g'), '');
  return h;
};

// Páginas que en el original tienen más de un H1 y se dejan así hasta que Yama decida.
export const variosH1Permitidos = new Set(Object.keys(fallos.varios_h1?.paginas ?? {}));

// Páginas que dan error en la web viva: no hay HTML con el que comparar.
export const sinReferencia = new Set(fallos.paginas_con_error_500?.paginas ?? []);

// Páginas que en la web viva ya redirigían: no se publican (301 en netlify.toml). Los comparadores no las echan en falta.
export const redirigidas = new Set(Object.keys(JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')).redirecciones?.cambios ?? {}).map((u) => `https://casacontainer.info${u}`));
