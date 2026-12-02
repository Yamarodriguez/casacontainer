// Compara el ASPECTO de la web nueva con la copia de la web de ahora: en cada página de
// muestra, a 1400 y 390 px, mide dónde cae y qué tamaño tiene cada bloque de Elementor
// (por su data-id), la cabecera y el pie, y su letra y color. Avisa si algo se mueve más de
// 8 px de alto o cambia de letra o color. Necesita las dos webs en marcha:
//   nueva: npx astro preview --port 4321 · de ahora: node scripts/servidor-viejo.mjs (4400)
// Detalle en informes/aspecto.json.
import fs from 'node:fs';
import { chromium } from 'playwright';

const MUESTRA = ['', 'tucuman', 'madrid', 'argentina', 'precios', 'catalogo', 'presupuesto-casa-contenedor', 'planos', 'fotos', '100m2', 'permisos', 'politica-de-cookies'];
const ANCHOS = [1400, 390];
const TOL = 8;

const medir = () => {
  const r = (el) => { const b = el.getBoundingClientRect(); return { y: Math.round(b.top + scrollY), h: Math.round(b.height), x: Math.round(b.left), w: Math.round(b.width) }; };
  const out = {};
  for (const el of document.querySelectorAll('[data-id]')) {
    const cs = getComputedStyle(el.querySelector('.elementor-heading-title, p, a, li') || el);
    out[el.getAttribute('data-id')] = { ...r(el), letra: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), tam: cs.fontSize, color: cs.color, visible: el.getBoundingClientRect().height > 0 };
  }
  for (const s of ['#top-bar-wrap', '#site-header', '#site-logo img', '#site-navigation-wrap', '#footer', 'body']) {
    const el = document.querySelector(s); if (el) out[s] = { ...r(el), visible: getComputedStyle(el).display !== 'none' };
  }
  out._alto = document.documentElement.scrollHeight;
  out._fondo = getComputedStyle(document.body).backgroundImage.replace(/^.*\//, '').replace(/["')]/g, '');
  return out;
};

const nav = await chromium.launch();
const resultado = [];
for (const ancho of ANCHOS) {
  const ctx = await nav.newContext({ viewport: { width: ancho, height: 900 } });
  const pag = await ctx.newPage();
  for (const ruta of MUESTRA) {
    const ver = async (base) => {
      await pag.goto(`${base}/${ruta}${ruta ? '/' : ''}`, { waitUntil: 'load', timeout: 60000 });
      await pag.evaluate(() => document.fonts.ready);
      // Que se carguen las fotos de fondo (se cargan al acercarse)
      await pag.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); });
      return pag.evaluate(medir);
    };
    const viejo = await ver('http://localhost:4400');
    const nuevo = await ver('http://localhost:4321');
    const dif = [];
    for (const [k, v] of Object.entries(viejo)) {
      if (k.startsWith('_')) continue;
      const n = nuevo[k];
      if (!n) { if (v.visible && v.h > 0) dif.push(`${k}: falta en la nueva`); continue; }
      if (v.visible !== n.visible) dif.push(`${k}: visible ${v.visible} → ${n.visible}`);
      if (Math.abs(v.h - n.h) > TOL) dif.push(`${k}: alto ${v.h} → ${n.h}`);
      if (Math.abs(v.w - n.w) > TOL) dif.push(`${k}: ancho ${v.w} → ${n.w}`);
      if (v.letra && n.letra && v.letra !== n.letra) dif.push(`${k}: letra ${v.letra} → ${n.letra}`);
      if (v.tam && n.tam && v.tam !== n.tam) dif.push(`${k}: tamaño ${v.tam} → ${n.tam}`);
      if (v.color && n.color && v.color !== n.color) dif.push(`${k}: color ${v.color} → ${n.color}`);
    }
    if (viejo._fondo !== nuevo._fondo) dif.push(`fondo ${viejo._fondo} → ${nuevo._fondo}`);
    const alto = [viejo._alto, nuevo._alto];
    resultado.push({ ruta: '/' + ruta, ancho, alto, diferencias: dif });
    console.log(`${ancho}px /${ruta}: alto ${alto[0]} → ${alto[1]}, ${dif.length} diferencias`);
  }
  await ctx.close();
}
await nav.close();
fs.writeFileSync('informes/aspecto.json', JSON.stringify(resultado, null, 1));
