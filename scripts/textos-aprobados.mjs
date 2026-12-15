// Cambios de texto aprobados por el usuario (src/data/cambios-aprobados.json):
// - nombres_corregidos: nombres de ciudad mal escritos -> bien escritos, en todo el texto
//   (títulos, descripciones, encabezados, párrafos y menús). Nunca en direcciones ni nombres
//   de fichero: se salta lo que va pegado a «-», «/», «=», «%» o «+».
// - textos_de_fotos: texto de la foto (alt) con el nombre bien escrito (solo los textos exactos aprobados).
// - encabezados_limpios: encabezados (y su tabla de contenidos) sin la errata «contendores» ni «contendor».
// - restos_quitados: notas de borrador que se quitan del texto («( FOTO, ENLACE,..)»), solo el texto exacto.
// - titulos_limpios: títulos sin la errata «contendores».
// - descripciones_limpias: en las descripciones (meta y para compartir), sin ✅ y con la errata corregida.
//
// Se usa de dos formas:
// 1. `node scripts/textos-aprobados.mjs` aplica los cambios a src/content/pages/*.json,
//    src/data/seo.json, src/data/indices.json y src/data/menus.json (va al final de `npm run generar`). Repetirlo no cambia nada.
// 2. Los comparadores importan `corregirNombres` y lo aplican al original antes de comparar,
//    para que el cambio aprobado no cuente como diferencia.
// Para deshacer: se quita la entrada de cambios-aprobados.json y se ejecuta `npm run generar`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CAMBIOS = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8'));
const NOMBRES = (CAMBIOS.nombres_corregidos?.cambios ?? []).map(({ de, a }) => [new RegExp(`(?<![\\-/=%+\\w])(?:${de})(?![\\-\\w])`, 'g'), a]);
const LIMPIAS = CAMBIOS.descripciones_limpias ?? null;
const FOTOS = CAMBIOS.textos_de_fotos?.cambios ?? {};
const RESTOS = CAMBIOS.restos_quitados?.textos ?? [];
const TITULOS = Object.entries(CAMBIOS.titulos_limpios?.cambios ?? {}).map(([de, a]) => [new RegExp(`\\b${de}\\b`, 'g'), a]);

const ENCABEZADOS = Object.entries(CAMBIOS.encabezados_limpios?.cambios ?? {}).map(([de, a]) => [new RegExp(`\\b${de}\\b`, 'gi'), a]);
// Encabezados sin la errata aprobada (encabezados_limpios); respeta la mayúscula inicial.
export const limpiarEncabezado = (t) => (typeof t === 'string'
  ? ENCABEZADOS.reduce((s, [re, a]) => s.replace(re, (m) => (m[0] === m[0].toUpperCase() ? a[0].toUpperCase() + a.slice(1) : a)), t)
  : t);
// Lo mismo dentro de un HTML (para el original, antes de comparar): solo dentro de <h1>…<h6>
// y de los enlaces de la tabla de contenidos.
export const corregirEncabezadosHtml = (h) => h
  .replace(/<h([1-6])\b[^>]*>[\s\S]*?<\/h\1>/gi, (m) => limpiarEncabezado(m))
  .replace(/<a\b[^>]*class="ez-toc-link[^"]*"[^>]*>[\s\S]*?<\/a>/gi, (m) => m.replace(/>([^<]*)</g, (x, t) => `>${limpiarEncabezado(t)}<`));

// Sin las notas de borrador aprobadas (restos_quitados), con el espacio que llevan delante. Vale para texto y para HTML.
const RE_RESTOS = RESTOS.map((r) => new RegExp(`(?:\\s|&nbsp;)*${r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'g'));
export const quitarRestos = (t) => (typeof t === 'string' ? RE_RESTOS.reduce((s, re) => s.replace(re, ''), t) : t);

// Texto de la foto (alt) corregido: solo el texto exacto aprobado (textos_de_fotos).
export const corregirFoto = (t) => (typeof t === 'string' && FOTOS[t] ? FOTOS[t] : t);
// Lo mismo dentro de un HTML (para el original, antes de comparar).
export const corregirFotosHtml = (h) => Object.entries(FOTOS).reduce((s, [de, a]) => s.split(`alt="${de}"`).join(`alt="${a}"`), h);
// Títulos (de Google y de compartir) sin la errata aprobada (titulos_limpios).
export const limpiarTitulo = (t) => (typeof t === 'string' ? TITULOS.reduce((s, [re, a]) => s.replace(re, a), t) : t);

export const corregirNombres = (t) => (typeof t === 'string' ? NOMBRES.reduce((s, [re, a]) => s.replace(re, a), t) : t);

export const limpiarDescripcion = (t) => {
  if (typeof t !== 'string' || !LIMPIAS) return t;
  let s = t;
  for (const q of LIMPIAS.quitar ?? []) s = s.split(q).join(' ');
  for (const [de, a] of Object.entries(LIMPIAS.cambios ?? {})) s = s.replace(new RegExp(`\\b${de}\\b`, 'g'), a);
  return s.replace(/\s+,/g, ',').replace(/\s{2,}/g, ' ').trim();
};

// Claves que nunca son texto visible: direcciones, ficheros, identificadores.
const NO_TEXTO = new Set(['slug', 'slug_wp', 'url', 'href', 'href_original', 'src', 'srcset', 'id', 'modelo_id', 'logo', 'foto_destacada', 'imagen', 'fondos', 'elementor', 'menu']);
const recorrer = (v, clave) => {
  if (NO_TEXTO.has(clave)) return v;
  if (typeof v === 'string') return clave === 'alt' ? corregirFoto(corregirNombres(v)) : quitarRestos(corregirNombres(v));
  if (Array.isArray(v)) return v.map((x) => recorrer(x, ''));
  if (v && typeof v === 'object') {
    const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, recorrer(x, k)]));
    // Encabezados de la página (type heading) y de la tabla de contenidos (items con id y texto)
    if (o.type === 'heading') { o.text = limpiarEncabezado(o.text); if (o.html) o.html = limpiarEncabezado(o.html); }
    if (typeof o.texto === 'string' && typeof o.id === 'string' && 'nivel' in o) o.texto = limpiarEncabezado(o.texto);
    return o;
  }
  return v;
};

function aplicar() {
  let paginas = 0, seoCambios = 0;
  const guardar = (f, antes, despues) => {
    const nuevo = JSON.stringify(despues, null, 1) + '\n';
    if (nuevo !== JSON.stringify(antes, null, 1) + '\n') { fs.writeFileSync(f, nuevo); return true; }
    return false;
  };
  for (const f of fs.readdirSync('src/content/pages')) {
    const ruta = path.join('src/content/pages', f);
    const p = JSON.parse(fs.readFileSync(ruta, 'utf8'));
    if (guardar(ruta, p, recorrer(p, ''))) paginas++;
  }
  const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
  const seoNuevo = {};
  for (const [slug, s] of Object.entries(seo)) {
    const n = structuredClone(s);
    n.titulo = limpiarTitulo(corregirNombres(n.titulo));
    n.descripcion = limpiarDescripcion(corregirNombres(n.descripcion));
    if (n.og) {
      n.og.titulo = limpiarTitulo(corregirNombres(n.og.titulo));
      n.og.descripcion = limpiarDescripcion(corregirNombres(n.og.descripcion));
    }
    if (JSON.stringify(n) !== JSON.stringify(s)) seoCambios++;
    seoNuevo[slug] = n;
  }
  guardar('src/data/seo.json', seo, seoNuevo);
  const indices = JSON.parse(fs.readFileSync('src/data/indices.json', 'utf8'));
  const indicesCambiados = guardar('src/data/indices.json', indices, recorrer(indices, ''));
  const menus = JSON.parse(fs.readFileSync('src/data/menus.json', 'utf8'));
  const menusCambiados = guardar('src/data/menus.json', menus, recorrer(menus, ''));
  console.log(`Textos aprobados: ${paginas} páginas, ${seoCambios} títulos o descripciones, índices ${indicesCambiados ? 'cambiados' : 'sin cambios'}, menús ${menusCambiados ? 'cambiados' : 'sin cambios'}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) aplicar();
