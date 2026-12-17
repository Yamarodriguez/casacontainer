// Páginas de precios y permisos por país (muestra de Argentina y México, 17-12-2026).
// Textos: src/data/temas/<pais>.mjs, propios y con la fuente de cada cifra enlazada.
// Salida: src/content/nuevas/<slug>.json, src/data/indices-temas.json (tabla de contenidos) y la foto
// en public/img/2026/12 (copia de una foto propia, si no existe ya).
// Uso: npm run temas-pais (va al final de `npm run generar`). Después, `npm run medidas` para las fotos.
// El menú del país lleva a estas páginas en vez de a las generales: cambios-aprobados.json → temas_pais.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEN = 'src/data/temas';
const DESTINO = 'src/content/nuevas';
const FECHA = '2026-12-17 10:00:00';
const molde = JSON.parse(fs.readFileSync('src/content/pages/madrid.json', 'utf8'));
const plano = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const ancla = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_');
const enlace = (x, t) => `<a href="${x.url}" rel="noopener" target="_blank">${t}</a>`;
const lista = (xs, tag = 'ul') => `<${tag}>${xs.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
const pasos = (xs) => lista(xs, 'ol');
const tabla = (cab, filas) => `<table class="tabla-datos"><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c, i) => `<td><span class="col">${cab[i + 1]}:</span> ${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

async function foto({ origen, archivo }) {
  const src = `/img/2026/12/${archivo}.jpg`;
  const destino = path.join('public', src);
  if (!fs.existsSync(destino)) {
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(path.join('public', origen)).resize({ width: 1600, withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(destino);
  }
  return src;
}

const indices = {};
let total = 0;
fs.mkdirSync(DESTINO, { recursive: true });
for (const fichero of fs.readdirSync(ORIGEN).filter((x) => x.endsWith('.mjs')).sort()) {
  const { fuentes, paginas } = await import(new URL(`../${ORIGEN}/${fichero}`, import.meta.url));
  const f = (k, t) => { if (!fuentes[k]) throw new Error(`fuente desconocida: ${k}`); return enlace(fuentes[k], t); };
  for (const d of paginas({ f, tabla, lista, pasos })) {
    if (d.titulo_seo.length > 60) throw new Error(`${d.slug}: título de ${d.titulo_seo.length} letras`);
    if (d.descripcion.length < 110 || d.descripcion.length > 155) throw new Error(`${d.slug}: descripción de ${d.descripcion.length} letras`);
    const src = await foto(d.foto);
    // Las fuentes citadas en la página, en el orden en que salen
    const cuerpo = d.apartados.map((a) => a[1]).join('');
    const citadas = Object.values(fuentes).filter((x) => cuerpo.includes(`"${x.url}"`)).sort((a, b) => cuerpo.indexOf(a.url) - cuerpo.indexOf(b.url));

    const blocks = [];
    const pon = (b) => blocks.push(b) - 1;
    // «US$ 13.000» y «30 m²» no se parten en dos líneas
    const junto = (h) => h.replace(/US\$ (?=\d)/g, 'US$\u00a0').replace(/(\d) (m²|m\b|cm\b|%)/g, '$1\u00a0$2');
    const texto = (h) => { const html = junto(h); return pon({ type: 'text', html, text: plano(html) }); };
    const mitad = Math.ceil(d.datos.length / 2);
    const dato = ([k, v]) => `<strong>${k}:</strong> ${v}`;
    pon({ type: 'heading', tag: 'h1', text: d.h1 });
    pon({ type: 'image', src, alt: d.foto.alt, size: 'large' });
    texto(`<p>${d.intro}</p>`);
    texto(`<p>${d.vistazo}</p>`);
    texto(lista(d.datos.slice(0, mitad).map(dato)));
    texto(lista(d.datos.slice(mitad).map(dato)));

    // Portada de la página: las tres primeras secciones de Madrid (título, foto y texto con la tabla de contenidos)
    const arbol = structuredClone(molde.elementor.slice(0, 3));
    const sinH2 = (x) => { if (x.hijos) { x.hijos = x.hijos.filter((h) => !(h.t === 'w' && h.wt === 'heading' && h.b === 6)); x.hijos.forEach(sinH2); } };
    arbol.forEach(sinH2);
    let n = 0;
    const id = () => `tp${String(++n).padStart(5, '0')}`;
    const w = (wt, extra) => { const i = id(); return { t: 'w', id: i, wt, cls: `elementor-widget elementor-widget-${wt}`, ...extra }; };
    const col = (hijos, ancho = 100) => { const i = id(); return { t: 'k', id: i, cls: `elementor-column elementor-col-${ancho} elementor-top-column elementor-element elementor-element-${i}`, hijos }; };
    const seccion = (hijos) => { const i = id(); arbol.push({ t: 's', id: i, gap: 'default', cls: `elementor-section elementor-top-section elementor-element elementor-element-${i} elementor-section-boxed elementor-section-height-default tema-pais`, hijos }); };
    const h2 = (t) => w('heading', { tag: 'h2', size: 'default', b: pon({ type: 'heading', tag: 'h2', text: t }) });
    const t = (html) => w('text-editor', { b: texto(html) });

    for (const [titulo, html] of d.apartados) seccion([col([h2(titulo), t(html)])]);
    seccion([
      col([h2(d.cierre[0]), t(`<p>${d.cierre[1]}</p>`)], 50),
      col([w('image', { b: pon({ ...molde.blocks[60], alt: 'Catálogo de casas con contenedores' }) }), w('button', { b: pon({ type: 'button', text: 'Descargar el catálogo', size: 'sm', href: '/catalogo/' }) })], 50),
    ]);
    seccion([col([w('heading', { tag: 'p', size: 'default', b: pon({ type: 'heading', tag: 'p', text: 'Preguntas frecuentes' }) }), w('toggle', { tag: 'h2', b: pon({ type: 'toggle', items: d.faq.map(([title, r]) => ({ title, html: `<p>${r}</p>` })) }) })])]);
    seccion([col([h2('Fuentes consultadas'), t(lista(citadas.map((x) => enlace(x, x.texto))))])]);

    fs.writeFileSync(path.join(DESTINO, `${d.slug}.json`), JSON.stringify({
      slug: d.slug, id: 'nueva', title: d.h1, titulo_seo: d.titulo_seo, url: `https://casacontainer.info/${d.slug}/`, nueva: true, tema: true,
      meta_description: d.descripcion, palabra_clave: d.h1, menu: d.menu, logo: '', foto_destacada: src,
      fecha: FECHA, modificada: FECHA, fecha_gmt: FECHA, modificada_gmt: FECHA, h1_es_titulo: false, fondos: molde.fondos,
      blocks, elementor: arbol, modelo_id: molde.id,
    }, null, 1) + '\n');
    indices[d.slug] = { widget: 'e15c807', titulo: 'Tabla de Contenidos', items: blocks.filter((b) => b.type === 'heading' && b.tag === 'h2').map((b) => ({ id: ancla(b.text), texto: b.text, nivel: 2 })) };
    total++;
  }
}
fs.writeFileSync('src/data/indices-temas.json', JSON.stringify(indices, null, 1) + '\n');
console.log(`Páginas de tema por país: ${total}`);
