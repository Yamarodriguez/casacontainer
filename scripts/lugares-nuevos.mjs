// Páginas nuevas de lugares de España (pedidas por el usuario el 16-12-2026: «analiza Valencia o
// Madrid y haz la misma estructura, el nombre de la imagen, los H1 y H2, y mejoras»).
// Molde: src/content/pages/madrid.json (mismas secciones, mismo orden, mismos H1 y H2).
// Textos: src/data/lugares/*.json, propios de cada lugar y con fuentes oficiales.
// Salida: src/content/nuevas/<slug>.json, src/data/indices-nuevos.json (tabla de contenidos)
// y public/img/2026/12/Casas-contenedores-<Lugar>.jpg (copia de una foto propia, si no existe ya).
// Uso: node scripts/lugares-nuevos.mjs   (va al final de `npm run generar`, después de paginas-nuevas.mjs,
// que vacía src/content/nuevas). Después, `npm run medidas` para las fotos.
// Para quitar una página: borrar su entrada de src/data/lugares/ y de cambios-aprobados.json → menu_anadidos.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEN = 'src/data/lugares';
const DESTINO = 'src/content/nuevas';
const CARPETA_FOTOS = '/img/2026/12';
const molde = JSON.parse(fs.readFileSync('src/content/pages/madrid.json', 'utf8'));
const boe = (id) => `https://www.boe.es/buscar/act.php?id=${id}`;
// ley: true = sale también enlazada en el apartado de permisos
const FUENTES = {
  can: { ley: true, url: boe('BOE-A-2017-10295'), texto: 'Ley 4/2017, del Suelo y de los Espacios Naturales Protegidos de Canarias' },
  bal: { ley: true, url: boe('BOE-A-2018-806'), texto: 'Ley 12/2017, de urbanismo de las Illes Balears' },
  balr: { ley: true, url: boe('BOE-A-1997-18197'), texto: 'Ley 6/1997, del suelo rústico de las Islas Baleares' },
  cyl: { ley: true, url: boe('BOE-A-1999-12599'), texto: 'Ley 5/1999, de Urbanismo de Castilla y León' },
  clm: { ley: true, url: boe('DOCM-q-2023-90063'), texto: 'Decreto Legislativo 1/2023, Ley de Ordenación del Territorio y de la Actividad Urbanística de Castilla-La Mancha' },
  cv: { ley: true, url: boe('DOGV-r-2021-90283'), texto: 'Decreto Legislativo 1/2021, ley de ordenación del territorio, urbanismo y paisaje de la Comunitat Valenciana (TRLOTUP)' },
  and: { ley: true, url: boe('BOE-A-2021-20916'), texto: 'Ley 7/2021, de impulso para la sostenibilidad del territorio de Andalucía' },
  pv: { ley: true, url: boe('BOE-A-2011-17400'), texto: 'Ley 2/2006, de Suelo y Urbanismo del País Vasco' },
  gal: { ley: true, url: boe('BOE-A-2016-3191'), texto: 'Ley 2/2016, del suelo de Galicia' },
  mur: { ley: true, url: boe('BOE-A-2015-4790'), texto: 'Ley 13/2015, de ordenación territorial y urbanística de la Región de Murcia' },
  marmenor: { ley: true, url: boe('BOE-A-2020-9793'), texto: 'Ley 3/2020, de recuperación y protección del Mar Menor' },
  loe: { url: boe('BOE-A-1999-21567'), texto: 'Ley 38/1999, de Ordenación de la Edificación (proyecto obligatorio en vivienda)' },
  he: { url: 'https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf', texto: 'Código Técnico, documento DB-HE: zonas climáticas y aislamiento (PDF)' },
  hs: { url: 'https://www.codigotecnico.org/pdf/Documentos/HS/DBHS.pdf', texto: 'Código Técnico, documento DB-HS: municipios con protección frente al radón (PDF)' },
  ae: { url: 'https://www.codigotecnico.org/pdf/Documentos/SE/DBSE-AE.pdf', texto: 'Código Técnico, documento DB SE-AE: mapa de viento (PDF)' },
  palmas: { url: 'https://www.palmasport.es/', texto: 'Autoridad Portuaria de Las Palmas: puertos' },
  tfport: { url: 'https://www.puertosdetenerife.org/', texto: 'Autoridad Portuaria de Santa Cruz de Tenerife: puertos' },
  apb: { url: 'https://www.portsdebalears.com/es', texto: 'Autoridad Portuaria de Baleares: puertos' },
  ine: { url: 'https://www.ine.es/jaxiT3/Tabla.htm?t=29005', texto: 'INE: población por municipios a 1 de enero de 2026' },
};

const p = (...xs) => xs.map((x) => `<p>${x}</p>`).join('');
const plano = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const lista = (xs, tag = 'ul') => `<${tag}>${xs.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
const enlace = (f, t = f.texto) => `<a href="${f.url}" rel="noopener" target="_blank">${t}</a>`;
const ancla = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_');

/** Título de Google: como los de ahora («Casas contenedores X - Casa contenedor X») si cabe en 60 letras */
function tituloSeo(n) {
  const base = `Casas contenedores ${n}`;
  return [`${base} - Casa contenedor ${n}`, `${base} - Precios y permisos`, `${base} - Permisos`].find((t) => t.length <= 60);
}

const lugares = fs.readdirSync(ORIGEN).filter((f) => f.endsWith('.json')).sort()
  .flatMap((f) => JSON.parse(fs.readFileSync(path.join(ORIGEN, f), 'utf8')));
const nombres = Object.fromEntries(lugares.map((l) => [l.slug, l.nombre]));
const nombreDe = (slug) => {
  if (nombres[slug]) return `Casas contenedores ${nombres[slug]}`;
  const f = `src/content/pages/${slug}.json`;
  if (!fs.existsSync(f)) throw new Error(`enlace a una página que no existe: ${slug}`);
  return JSON.parse(fs.readFileSync(f, 'utf8')).title.trim();
};

/** Copia de una foto propia con el nombre del lugar, como en Madrid (Casas-contenedores-Madrid.jpg) */
async function foto(l) {
  const src = `${CARPETA_FOTOS}/Casas-contenedores-${l.archivo}.jpg`;
  const destino = path.join('public', src);
  if (!fs.existsSync(destino)) {
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    let im = sharp(path.join('public', l.origen));
    const { width: w, height: h } = await im.metadata();
    // «recorte»: solo la parte derecha (otro encuadre, o para dejar fuera el rótulo de la foto común)
    if (l.recorte === 'derecha') { const x = Math.round(w * 0.36); im = im.extract({ left: x, top: 0, width: w - x, height: h }); }
    await im.resize({ width: 1600, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(destino);
  }
  return src;
}

const indices = {};
fs.mkdirSync(DESTINO, { recursive: true });
for (const l of lugares) {
  const n = l.nombre;
  const blocks = structuredClone(molde.blocks);
  const src = await foto(l);
  const mitad = Math.ceil(l.datos.length / 2);
  const dato = ([k, v]) => `<strong>${k}:</strong> ${v}`;
  const fuentes = l.fuentes.map((k) => { if (!FUENTES[k]) throw new Error(`fuente desconocida: ${k} (${l.slug})`); return FUENTES[k]; });
  const leyes = fuentes.filter((f) => f.ley);

  // Encabezados: los de Madrid con el nombre del lugar y las erratas corregidas
  for (const b of blocks) {
    if (b.type !== 'heading') continue;
    b.text = b.text.replace(/Madrid/g, n).replace('Interio de', 'Interior de').replace('Catalogo', 'Catálogo').replace('Pergolas', 'Pérgolas');
    delete b.html;
  }
  // Textos propios (número de bloque del molde)
  const textos = {
    2: p(l.intro),
    3: p(`${n}, de un vistazo`),
    4: lista(l.datos.slice(0, mitad).map(dato)),
    5: lista(l.datos.slice(mitad).map(dato)),
    8: p(l.usos),
    9: p(l.transporte),
    10: p(l.clima, `También te puede interesar: ${l.enlaces.map((s) => `<a href="/${s}/">${nombreDe(s)}</a>`).join(', ')}.`),
    12: p(l.modelos),
    54: p(l.precio1, 'Como referencia, solo la estructura del contenedor, sin obra ni transporte:') + lista(['<strong>20 pies de segunda mano:</strong> de 800 a 2.000 euros.', '<strong>20 pies nuevo:</strong> unos 3.500 euros.', '<strong>40 pies de segunda mano:</strong> unos 4.000 euros.', '<strong>40 pies nuevo:</strong> unos 5.000 euros.']),
    56: p(l.precio2),
    59: p(`Descarga gratis el catálogo, con diseños, planos y precios de varios modelos, y compáralo con lo que admite tu parcela ${l.en}.`),
    63: p(l.dentro),
    64: p('Mira ejemplos de cocinas, salones, baños y dormitorios dentro de un contenedor.'),
    69: p('Ideas de distribución y de acabados para aprovechar cada metro.'),
    74: p(l.diseno),
    79: p(l.planos),
    82: p(l.permiso1),
    84: p(l.permiso2),
    85: p(l.permiso3),
    86: p(`Puedes leer la norma completa aquí: ${leyes.map((f) => enlace(f)).join(' y ')}. Esta información es orientativa, consultada en diciembre de 2026: quien decide sobre tu parcela es el ayuntamiento.`),
    91: p(l.empresas),
    92: p('Compara al menos dos o tres ofertas con las mismas calidades.'),
    108: p('Fotos de casas hechas con contenedores: modelos, fachadas y terrazas para coger ideas.'),
    112: p(l.tiempos),
    116: p(`<strong>¿Cómo construir una casa con contenedores ${l.en}?</strong>`),
    117: lista(l.pasos, 'ol'),
    121: `<h3>Ventajas ${l.en}</h3>${lista(l.ventajas)}`,
    122: `<h3>Desventajas ${l.en}</h3>${lista(l.desventajas)}`,
    125: p(l.cierre),
    128: p('Compara siempre el precio de la casa terminada, no el del módulo: un contenedor barato con mucha obra pendiente sale caro.'),
    132: p(l.presupuesto),
  };
  for (const [i, html] of Object.entries(textos)) {
    if (blocks[i].type !== 'text') throw new Error(`el bloque ${i} del molde ya no es un texto`);
    blocks[i] = { type: 'text', html, text: plano(html) };
  }
  blocks[61].text = 'Descarga PDF gratis';
  blocks[123].text = 'Sigue leyendo aquí: también encontrarás vídeos informativos';
  // Foto principal con el nombre del lugar; en las demás, el texto de la foto sin guiones
  for (const b of blocks) if (b.type === 'image') b.alt = (b.alt || path.basename(b.src).replace(/\.\w+$/, '')).replace(/-\d+$/, '').replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase());
  blocks[1] = { ...blocks[1], src, alt: `Casas contenedores ${n}: ${l.foto} (diseño de ejemplo)` };
  delete blocks[1].wpid;
  blocks[135] = { ...blocks[135], items: l.faq.map(([title, r]) => ({ title, html: p(r) })) };
  blocks[137] = { ...blocks[137], address: l.mapa };
  blocks.push({ type: 'heading', tag: 'h2', text: 'Fuentes consultadas' });
  blocks.push({ type: 'text', html: lista(fuentes.map((f) => enlace(f))), text: fuentes.map((f) => f.texto).join(' ') });

  // Árbol de Elementor del molde. Fuera: el párrafo suelto de los modelos (52) y los anuncios
  // «NO HAY EMPRESA ANUNCIADA» / «ANUNCIE SU EMPRESA AQUI» (94-105), que no aportan nada a quien lee.
  const fuera = (b) => b === 52 || (b >= 94 && b <= 105);
  const copiar = (x) => {
    if (x.t === 'w') return { ...x };
    const hijos = x.hijos.filter((h) => !(h.t === 'w' && h.b !== undefined && fuera(h.b))).map(copiar);
    return { ...x, hijos };
  };
  const arbol = molde.elementor.map(copiar);
  // Fuentes: misma caja que la sección del mapa, justo detrás
  const iMapa = arbol.findIndex((s) => JSON.stringify(s).includes('"google_maps"'));
  const w = (wt, id, extra) => ({ t: 'w', id, wt, cls: `elementor-widget elementor-widget-${wt}`, ...extra });
  const base = 'elementor-element elementor-element-';
  arbol.splice(iMapa + 1, 0, {
    t: 's', id: 'fue0001', gap: 'default', cls: `elementor-section elementor-top-section ${base}fue0001 elementor-section-boxed elementor-section-height-default`,
    hijos: [{ t: 'k', id: 'fue0002', cls: `elementor-column elementor-col-100 elementor-top-column ${base}fue0002`, hijos: [
      w('heading', 'fue0003', { tag: 'h2', size: 'default', b: 138 }), w('text-editor', 'fue0004', { b: 139 })] }],
  });

  // Se quitan de la lista los bloques que ya no se usan y se renumeran
  const usados = [];
  const ver = (x) => { if (x.t === 'w') { if (x.b !== undefined) { usados.push(blocks[x.b]); x.b = usados.length - 1; } } else x.hijos.forEach(ver); };
  arbol.forEach(ver);

  const titulo_seo = tituloSeo(n);
  if (!titulo_seo) throw new Error(`título demasiado largo: ${l.slug}`);
  if (l.descripcion.length < 110 || l.descripcion.length > 155) throw new Error(`descripción de ${l.descripcion.length} letras: ${l.slug}`);
  const fecha = l.fecha ?? '2026-12-16 10:00:00';
  fs.writeFileSync(path.join(DESTINO, `${l.slug}.json`), JSON.stringify({
    slug: l.slug, id: 'nueva', title: `Casas contenedores ${n}`, titulo_seo, url: `https://casacontainer.info/${l.slug}/`, nueva: true,
    meta_description: l.descripcion, palabra_clave: `Casas contenedores ${n}`, menu: 'espana', logo: '', foto_destacada: src,
    fecha, modificada: fecha, fecha_gmt: fecha, modificada_gmt: fecha, h1_es_titulo: false, fondos: molde.fondos,
    blocks: usados, elementor: arbol, modelo_id: molde.id,
  }, null, 1) + '\n');

  indices[l.slug] = { widget: 'e15c807', titulo: 'Tabla de Contenidos', items: usados.filter((b) => b.type === 'heading' && /^h[23]$/.test(b.tag)).map((b) => ({ id: ancla(b.text), texto: b.text, nivel: +b.tag[1] })) };
}
fs.writeFileSync('src/data/indices-nuevos.json', JSON.stringify(indices, null, 1) + '\n');
console.log(`Lugares nuevos: ${lugares.length}`);
