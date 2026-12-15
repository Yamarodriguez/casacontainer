// npm run todo:visual: barrido de 404 (C5), contraste (C4) y capturas de cada tipo
// de página a 1400 y 390 px. Sirve dist/ con astro preview, así que hace falta
// haber compilado antes (npm run todo lo hace).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const ROTAS_ORIGINAL = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8')).imagenes_externas_rotas?.urls ?? [];
import net from 'node:net';
import { chromium } from 'playwright';

// Puerto libre que elige el sistema: con uno fijo, si otro servidor (otra web) lo
// tenía ocupado, el barrido medía esa otra web y daba 404 falsos.
const PUERTO = await new Promise((ok) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
const BASE = `http://localhost:${PUERTO}`;
// Un tipo de página de cada clase (el diseño se decide por tipo, no por página).
const TIPOS = [
  ['inicio', '/'], ['ciudad-argentina', '/tucuman/'], ['ciudad-espana', '/madrid/'], ['pais', '/argentina/'],
  ['modelo', '/20-pies/'], ['galeria', '/casa-en-un-contenedor/'], ['precios', '/precios/'], ['planos', '/planos/'],
  ['presupuesto', '/presupuesto-casa-contenedor/'], ['catalogo', '/catalogo/'], ['legal', '/aviso-legal/'],
  ['cookies-vacia', '/politica-de-cookies/'], ['404', '/esta-pagina-no-existe/'],
];
const VISTAS = [['1400', 1400, 900], ['390', 390, 800]];

const servidor = spawn('npx', ['astro', 'preview', '--port', String(PUERTO)], { shell: true, stdio: 'ignore' });
const esperar = async () => { for (let i = 0; i < 60; i++) { try { const r = await fetch(BASE + '/'); if (r.ok) return; } catch {} await new Promise((r) => setTimeout(r, 500)); } throw new Error('El servidor no arrancó'); };

// Se ejecuta dentro de la página: contraste de cada texto visible.
const medirContraste = () => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const mezcla = (f, d) => ({ r: f.r * f.a + d.r * (1 - f.a), g: f.g * f.a + d.g * (1 - f.a), b: f.b * f.a + d.b * (1 - f.a), a: 1 });
  const fondos = (el) => { // lista de fondos posibles bajo el texto (varios si hay degradado)
    let capa = [{ r: 255, g: 255, b: 255, a: 1 }]; const pila = [];
    for (let e = el; e; e = e.parentElement) pila.push(e);
    for (const e of pila.reverse()) {
      const cs = getComputedStyle(e);
      const bi = cs.backgroundImage;
      if (bi && bi !== 'none') {
        // El paisaje de fondo de la web (body) queda detrás de la hoja blanca: no cuenta como foto bajo el texto
        if (/url\(/.test(bi) && e !== document.body && e !== document.documentElement) return { foto: true };
        const cols = [...bi.matchAll(/rgba?\([^)]+\)/g)].map((m) => parse(m[0])).filter((c) => c && c.a > 0.3);
        if (cols.length) { capa = cols.map((c) => mezcla(c, capa[0])); continue; }
      }
      const bg = parse(cs.backgroundColor);
      if (bg && bg.a > 0) capa = capa.map((c) => mezcla(bg, c));
    }
    return { capa };
  };
  const salida = [];
  const vistos = new Set();
  for (const el of document.querySelectorAll('body *')) {
    const propio = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!propio) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // Texto dentro de un menú cerrado o fuera de pantalla: no se ve, no se mide.
    if (r.bottom < 0 || r.right < 0 || r.left > innerWidth + 50) continue;
    const fg = parse(cs.color); if (!fg) continue;
    const px = parseFloat(cs.fontSize), peso = parseInt(cs.fontWeight, 10);
    const grande = px >= 24 || (px >= 18.66 && peso >= 700);
    const minimo = grande ? 3 : 4.5;
    const f = fondos(el);
    const clave = el.tagName + cs.color + cs.fontSize + (el.className || '') + (f.foto ? 'foto' : JSON.stringify(f.capa));
    if (vistos.has(clave)) continue; vistos.add(clave);
    if (f.foto) { salida.push({ tipo: 'foto', texto: el.textContent.trim().slice(0, 40), el: el.tagName + '.' + el.className }); continue; }
    const peor = Math.min(...f.capa.map((b) => ratio(mezcla(fg, b), b)));
    if (peor < minimo) salida.push({ tipo: 'bajo', ratio: +peor.toFixed(2), minimo, texto: el.textContent.trim().slice(0, 40), el: el.tagName + '.' + el.className, par: `${cs.color} sobre ${f.capa.map((b) => `rgb(${Math.round(b.r)}, ${Math.round(b.g)}, ${Math.round(b.b)})`).join(' / ')}` });
  }
  return { lista: salida, medidos: vistos.size };
};

// Colores de la web de ahora con poco contraste (enlaces naranjas sobre blanco…): el usuario pidió
// el 02-12-2026 el mismo aspecto que ahora, así que se conocen y no cuentan como fallo
// (src/data/fallos-original.json → contraste_original). Un color nuevo con poco contraste, sí.
const PARES_ORIGINAL = new Set(JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8')).contraste_original?.pares ?? []);

try {
  await esperar();
  // Usa el Chrome instalado en el ordenador (no hace falta bajar el de Playwright)
  const navegador = await chromium.launch({ channel: 'chrome' });
  fs.mkdirSync('capturas/visual', { recursive: true });
  const informe = { fallos404: [], contraste: [], desborde: [], fotosAMano: [] };
  for (const [nombre, ruta] of TIPOS) {
    for (const [vista, ancho, alto] of VISTAS) {
      const pagina = await navegador.newPage({ viewport: { width: ancho, height: alto } });
      const mal = [];
      pagina.on('response', (r) => { const u = r.url(); if (r.status() >= 400 && u.startsWith(BASE) && !(nombre === '404' && u === BASE + ruta)) mal.push(`${r.status()} ${u.replace(BASE, '')}`); });
      // Los vídeos se piden a trozos y el navegador corta la descarga a propósito: no es un fallo.
      pagina.on('requestfailed', (r) => { if (r.url().startsWith(BASE) && !/\.(mp4|webm)$/i.test(r.url())) mal.push(`fallo ${r.url().replace(BASE, '')}`); });
      await pagina.goto(BASE + ruta, { waitUntil: 'load', timeout: 60000 }); // 'load' y no 'networkidle': los vídeos de YouTube y los mapas siguen pidiendo cosas de fuera
      await pagina.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }); for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
      // Espera a que todas las fotos terminen de cargar y comprueba que se ven (no rotas, no vacías).
      await pagina.evaluate(async () => { await Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))); });
      await pagina.waitForTimeout(300);
      const rotas = await pagina.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')));
      // Las fotos rotas que ya lo están en el original (fallos-original.json) no cuentan como fallo de la migración
      rotas.filter((r) => !ROTAS_ORIGINAL.includes(r)).forEach((r) => informe.fallos404.push(`${nombre} (${vista}): foto sin cargar ${r}`));
      mal.forEach((m) => informe.fallos404.push(`${nombre} (${vista}): ${m}`));
      if (process.env.PRUEBA_CONTRASTE) await pagina.addStyleTag({ content: '.elementor p, .elementor a { color: #f2c200 !important; }' });
      // La tabla de contenidos y las preguntas, abiertas: cerradas no se medía su texto (15-12-2026)
      await pagina.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelectorAll('.elementor-toggle .elementor-tab-title, .elementor-toggle .elementor-tab-content').forEach((e) => e.classList.add('elementor-active')); });
      const medida = await pagina.evaluate(medirContraste);
      informe.medidos = (informe.medidos || 0) + medida.medidos;
      (informe.porPagina = informe.porPagina || {})[`${nombre} ${vista}`] = medida.medidos;
      for (const c of medida.lista) {
        if (c.tipo === 'foto') informe.fotosAMano.push(`${nombre} (${vista}): ${c.el} «${c.texto}»`);
        else if (PARES_ORIGINAL.has(c.par)) (informe.contrasteDelOriginal = informe.contrasteDelOriginal || []).push(`${nombre} (${vista}): ${c.ratio}:1 ${c.par} «${c.texto}»`);
        else informe.contraste.push(`${nombre} (${vista}): ${c.ratio}:1 (mín. ${c.minimo}) ${c.el} «${c.texto}» [${c.par}]`);
      }
      // La cabecera no puede crecer sin control (un logo sin tope la dejó de 500 px). Topes: la de la web
      // de ahora (logo grande centrado y menú debajo) mide 248 px en ordenador y 170 en el móvil.
      const altoCab = await pagina.evaluate(() => Math.round(document.querySelector('#site-header')?.getBoundingClientRect().height || 0));
      if (altoCab > (vista === '390' ? 180 : 260)) informe.desborde.push(`${nombre} (${vista}): la cabecera mide ${altoCab} px`);
      if (vista === '390' && await pagina.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) informe.desborde.push(`${nombre}: la página se sale de la pantalla a 390 px`);
      await pagina.addStyleTag({ content: '#site-header { position: relative !important; top: auto !important; }' }); // la cabecera fija sale mal en capturas de página entera
      await pagina.screenshot({ path: `capturas/visual/${nombre}-${vista}.png`, fullPage: true });
      await pagina.close();
    }
  }
  await navegador.close();
  fs.mkdirSync('informes', { recursive: true });
  fs.writeFileSync('informes/visual.json', JSON.stringify(informe, null, 1));
  const fallos = informe.fallos404.length + informe.contraste.length + informe.desborde.length;
  console.log(`Visual (${informe.medidos} grupos de texto medidos): ${informe.fallos404.length} 404, ${informe.contraste.length} de contraste, ${informe.desborde.length} desbordes; ${informe.fotosAMano.length} textos sobre foto a revisar a mano`);
  [...informe.fallos404, ...informe.contraste, ...informe.desborde].slice(0, 20).forEach((x) => console.log('  ' + x));
  process.exitCode = fallos ? 1 : 0;
} finally {
  servidor.kill();
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(servidor.pid), '/t', '/f'], { stdio: 'ignore' });
}
