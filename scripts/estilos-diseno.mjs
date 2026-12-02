// Rediseño: de cada post-<id>.css de Elementor se queda SOLO la colocación
// (columnas, anchos, cuadrículas, alineación, separaciones entre elementos y fotos
// de fondo). Colores, letras, bordes, sombras y márgenes los pone el diseño nuevo
// (public/diseno/base.css), igual en toda la web.
// Entrada: estilos-wordpress/uploads/elementor/css/post-*.css · Salida: public/diseno/post-*.css
import fs from 'node:fs';
import path from 'node:path';

const ORIGEN = 'estilos-wordpress/uploads/elementor/css';
const DESTINO = 'public/diseno';
const VARS = /^--(display|flex-direction|container-widget-(width|height|flex-grow|align-self)|flex-wrap(-mobile)?|gap|row-gap|column-gap|width|content-width|flex-grow|flex-shrink|flex-basis|justify-content|justify-items|align-items|align-self|align-content|e-con-grid-template-(columns|rows)|grid-auto-flow|video-aspect-ratio|min-height|spacer-size)$/;
const PROPS = /^(width|max-width|display|grid-template-columns|text-align|background-(image|position|size|repeat))$/;

// Trocea una hoja en reglas { media, sel, decl } (Elementor solo anida un nivel: @media)
function reglas(css) {
  const out = [];
  let i = 0;
  const leerBloque = (desde) => { let d = 0; for (let j = desde; j < css.length; j++) { if (css[j] === '{') d++; else if (css[j] === '}') { d--; if (d === 0) return j; } } return css.length; };
  while (i < css.length) {
    const a = css.indexOf('{', i);
    if (a < 0) break;
    const cabeza = css.slice(i, a).trim();
    const fin = leerBloque(a);
    const cuerpo = css.slice(a + 1, fin);
    if (cabeza.startsWith('@media')) {
      for (const r of reglas(cuerpo)) out.push({ media: cabeza, sel: r.sel, decl: r.decl });
    } else if (!cabeza.startsWith('@')) out.push({ media: '', sel: cabeza, decl: cuerpo });
    i = fin + 1;
  }
  return out;
}

// .elementor-123 .elementor-element.elementor-element-abc → .elementor-123 .elementor-element-abc (misma prioridad sobre base.css)
const corto = (sel) => sel.replace(/\.elementor-element\.elementor-element-/g, '.elementor-element-');

// --- Paleta de casacontainer (sacada de los post-*.css del original) ---
// Cada color del original se lleva al token más cercano de base.css, para que todo quede igual de ordenado.
const rgb = (h) => { const x = h.replace('#', ''); const v = x.length === 3 ? x.split('').map((c) => c + c).join('') : x.slice(0, 6); return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)); };
const luz = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
function token(hex) {
  const c = rgb(hex); const [r, g, b] = c; const l = luz(c);
  if (r > 235 && g > 235 && b > 235) return 'blanco';
  if (r > 200 && g > 200 && b < 140) return 'var(--amarillo)';
  if (r > 200 && g > 70 && g < 170 && b < 90) return 'var(--naranja)';
  if (b > r + 40 && b > 200 && l > 0.7) return 'var(--azul-claro)';
  if (b > r + 40 && g < 90) return 'var(--azul-vivo)';
  if (b > r + 30 && l < 0.5) return 'var(--azul)';
  if (Math.abs(r - g) < 20 && Math.abs(g - b) < 20) return l > 0.75 ? 'var(--gris-claro)' : l < 0.45 ? 'var(--gris-osc)' : 'var(--gris)';
  return l < 0.45 ? 'var(--azul)' : null;
}
const OSCUROS = new Set(['var(--azul)', 'var(--azul-vivo)', 'var(--gris-osc)', 'var(--gris)']);
function colorDe(selTodo, decl) {
  if (/:hover|:focus|::?before|::?after|svg|\.elementor-button/.test(selTodo)) return '';
  const sel = selTodo.split(',')[0].trim().replace(/:not\([^)]*\)/g, '');
  // Titulares con color propio (amarillo, naranja, azul…): el mismo token
  const tit = sel.match(/^(.*\.elementor-element-[0-9a-f]+)\s+\.elementor-heading-title$/);
  const c1 = decl.match(/(?:^|;)\s*color:\s*(#[0-9a-fA-F]{3,8})/)?.[1];
  if (tit && c1) { const t = token(c1); return t && t !== 'var(--gris-osc)' && t !== 'var(--gris)' ? `${corto(tit[1])} .elementor-heading-title{color:${t === 'blanco' ? 'var(--titulo-blanco,#fff)' : t}}` : ''; }
  // Fondos de sección o de columna
  const caja = sel.match(/^(.*\.elementor-element-[0-9a-f]+)(\s*>\s*\.elementor-(?:widget-wrap|element-populated))?$/);
  const c2 = decl.match(/background-color:\s*(#[0-9a-fA-F]{3,8})/)?.[1];
  // Texto con color propio (bloques de texto naranjas, amarillos o azules del original)
  if (caja && !caja[2] && !c2 && c1) {
    const t = token(c1);
    return ['var(--naranja)', 'var(--amarillo)', 'var(--azul)', 'var(--azul-vivo)'].includes(t) ? `${corto(caja[1])}{color:${t}}${corto(caja[1])} :is(p,li,span,strong,b){color:inherit}` : '';
  }
  if (!caja || !c2) return '';
  // Fondos en azul eléctrico → el azul de las tarjetas (más sobrio); el eléctrico queda para botones y enlaces
  const t = token(c2) === 'var(--azul-vivo)' ? 'var(--azul)' : token(c2);
  if (!t || t === 'blanco') return '';
  const s = corto(caja[1] + (caja[2] || ''));
  const oscuro = OSCUROS.has(t);
  // Fondo oscuro: texto blanco y el naranja, en su versión clara (el naranja sobre azul no se lee).
  // Fondo claro (amarillo, gris o azul claro): texto oscuro, aunque la sección de fuera sea azul.
  // :where: los titulares con color propio (amarillos) mandan.
  const relleno = caja[2] ? ';padding:clamp(16px,2vw,26px)' : '';
  if (oscuro) return `${s}{background-color:${t};border-radius:var(--radio)${relleno};color:#fff;--naranja:#ffd2ad;--titulo-blanco:#fff}:where(${s}) :is(p,li,span,strong,b,em,td,th,a:not(.elementor-button)){color:#fff}:where(${s}) .elementor-heading-title{color:#fff}`;
  return `${s}{background-color:${t};border-radius:var(--radio)${relleno};color:var(--texto);--naranja:#b84c00;--titulo-blanco:var(--tinta)}${s} :is(p,li,span,em,td,th,a:not(.elementor-button)){color:inherit}${s} :is(strong,b){color:var(--tinta)}:where(${s}) .elementor-heading-title{color:var(--tinta)}`;
}
let bloquesColor = 0;

fs.mkdirSync(DESTINO, { recursive: true });
let antes = 0, despues = 0, conFondo = 0;
for (const f of fs.readdirSync(ORIGEN).filter((x) => /^post-\d+\.css$/.test(x))) {
  const css = fs.readFileSync(path.join(ORIGEN, f), 'utf8');
  antes += css.length;
  const porMedia = new Map();
  const fondos = new Set();
  for (const { media, sel, decl } of reglas(css)) {
    if (!sel.includes('.elementor-element-')) continue;
    // La raya separadora: solo interesa hacia dónde va (izquierda, centro, derecha)
    // Rayas largas del original (más del 60 % de ancho): línea fina a todo lo ancho
    const larga = sel.match(/^(.*\.elementor-element-[0-9a-f]+)\s+\.elementor-divider-separator\s*$/);
    if (larga) {
      const ancho = +(decl.match(/width:\s*(\d+)%/)?.[1] ?? 0);
      if (ancho >= 60) {
        const lista = porMedia.get(media) ?? [];
        lista.push(`${corto(larga[1])} .elementor-divider-separator{width:100%;border-top:1px solid var(--linea)}`);
        porMedia.set(media, lista);
      }
      continue;
    }
    const raya = sel.match(/^(.*\.elementor-element-[0-9a-f]+)\s+\.elementor-divider\s*$/);
    if (raya) {
      const al = decl.match(/text-align:\s*(center|right|end|left|start)/)?.[1];
      if (al) {
        const lista = porMedia.get(media) ?? [];
        lista.push(`${corto(raya[1])}{--divider-align:${al === 'center' ? 'center' : /right|end/.test(al) ? 'flex-end' : 'flex-start'}}`);
        porMedia.set(media, lista);
      }
      continue;
    }
    // Colores del original, pasados a la paleta del diseño (mismo estilo, más ordenado):
    // fondos de secciones/columnas y color de los titulares.
    const col = colorDe(sel, decl);
    if (col) { const lista = porMedia.get(media) ?? []; lista.push(col); porMedia.set(media, lista); bloquesColor++; }
    // Los estados (:hover, ::before…) y los textos interiores son decoración
    if (/:hover|:focus|::?before|::?after|\.elementor-button|\.elementor-heading-title|\.elementor-divider|\.elementor-toggle|\.elementor-tab|\.elementor-icon|svg|\.elementor-image-gallery|\.gallery/.test(sel)) continue;
    const ok = decl.split(';').map((d) => d.trim()).filter((d) => {
      const p = d.slice(0, d.indexOf(':')).trim();
      return p && (VARS.test(p) || PROPS.test(p));
    }).filter((d) => !/^background-image:\s*none/.test(d));
    // Fuera de @media, lo que ya es el valor por defecto de un contenedor sobra
    const sobra = new Set(['--display:flex', '--flex-direction:column', '--container-widget-width:100%', '--container-widget-height:initial', '--container-widget-flex-grow:0', '--container-widget-align-self:initial', '--flex-wrap-mobile:wrap']);
    const final = media ? ok : ok.filter((d) => !sobra.has(d.replace(/\s+/g, '')));
    if (!final.length) continue;
    // Contenedores con foto de fondo: se oscurecen y el texto va en blanco
    if (ok.some((d) => d.startsWith('background-image')) && !/\.elementor-widget|img/.test(sel)) {
      const base = sel.split(',')[0].trim().replace(/:not\(\.e-lazyloaded\)|\.e-lazyloaded/g, '');
      fondos.add(corto(base).replace(/\s*>\s*\.e-con-inner$/, ''));
    }
    const lista = porMedia.get(media) ?? [];
    lista.push(`${corto(sel)}{${final.join(';')}}`);
    // Textos y separadores centrados: la columna de lectura (76ch) y la raya, también al centro
    const alineado = final.find((d) => /^text-align:\s*(center|right|end)/.test(d));
    if (alineado && /\.elementor-element-[0-9a-f]+$/.test(sel.trim())) {
      const centro = /center/.test(alineado);
      lista.push(`${corto(sel)}{--divider-align:${centro ? 'center' : 'flex-end'}}${corto(sel)}>.elementor-widget-container{margin-inline:${centro ? 'auto' : 'auto 0'}}`);
    }
    porMedia.set(media, lista);
  }
  let salida = '';
  for (const [media, lista] of porMedia) salida += media ? `${media}{${lista.join('')}}` : lista.join('');
  for (const s of fondos) {
    conFondo++;
    // Solo si encima hay texto: entonces la foto se oscurece y el texto va en blanco
    const t = `${s}:has(.elementor-widget-heading,.elementor-widget-text-editor)`;
    salida += `${s}{position:relative;background-size:cover;background-position:center}${t}{color:#fff}${t}::before{content:"";position:absolute;inset:0;background:rgba(14,16,18,.62);z-index:0}${t}>*{position:relative;z-index:1}:where(${t}) :is(h1,h2,h3,h4,h5,h6,.elementor-heading-title){color:var(--titulo-blanco,#fff)}:where(${t}) :is(p,li,a:not(.elementor-button)){color:#fff}`; // :where: un bloque de color claro dentro manda
  }
  despues += salida.length;
  fs.writeFileSync(path.join(DESTINO, f), salida);
}
console.log(`Colocación por página: ${Math.round(antes / 1024)} KB → ${Math.round(despues / 1024)} KB · ${conFondo} contenedores con foto de fondo · ${bloquesColor} reglas de color`);
