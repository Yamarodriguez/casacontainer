// C1: la secuencia de H1/H2/H3 de cada página en dist/ contra estructura-viva.json.
// Avanza con un puntero (hay títulos repetidos). Regla del H1 (D7): sin H1 en
// Elementor, el H1 es el título de la página.
import fs from 'node:fs';
import { redirigidas } from './erratas.mjs';
import { corregirNombres, limpiarEncabezado } from './textos-aprobados.mjs';
import path from 'node:path';

const viva = JSON.parse(fs.readFileSync('estructura-viva.json', 'utf8'));
const limpia = (s) =>
  s.replace(/<[^>]+>/g, '').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&#039;/g, "'")
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

// Apartados de otros países quitados el 15-12-2026 (cambios-aprobados.json → paises_final): en las páginas de
// país ya no está ese título y, en la portada, pasa a ser el de España.
const FINAL = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')).paises_final;
const sinPaises = (lista, ruta) => (!FINAL?.activo || !FINAL.quitar[ruta || 'index'] ? lista : lista
  .filter(([, t]) => !/en otros Paises$/i.test(t))
  .map(([tag, t]) => (!ruta && /contenedores Paises$/i.test(t) ? [tag, FINAL.portada.texto] : [tag, t])));

const diferencias = [];
let comparadas = 0;
for (const p of Object.values(viva)) {
  const ruta = new URL(p.url).pathname.replace(/^\/|\/$/g, '');
  const f = path.join('dist', ruta, 'index.html');
  if (redirigidas.has(p.url)) continue;
  if (!fs.existsSync(f)) { diferencias.push(`${p.url}: no existe en dist`); continue; }
  const html = fs.readFileSync(f, 'utf8');
  const nuevos = [...html.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => [m[1], limpia(m[2])]);
  // Nombres de ciudad corregidos con el visto bueno del usuario (cambios-aprobados.json → nombres_corregidos)
  let originales = p.headings.filter((h) => /^h[1-3]$/.test(h.tag)).map((h) => [h.tag, limpiarEncabezado(corregirNombres(limpia(h.text)))]);
  if (!originales.some(([t]) => t === 'h1')) originales = [['h1', limpiarEncabezado(corregirNombres(limpia(p.title)))], ...originales];
  originales = sinPaises(originales, ruta);
  comparadas++;
  let k = 0;
  for (const [tag, texto] of originales) {
    while (k < nuevos.length && !(nuevos[k][0] === tag && nuevos[k][1] === texto)) k++;
    if (k >= nuevos.length) { diferencias.push(`${p.url}: falta ${tag} «${texto}»`); break; }
    k++;
  }
}
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/encabezados.json', JSON.stringify({ comparadas, diferencias }, null, 1));
console.log(`Encabezados: ${comparadas} páginas comparadas, ${diferencias.length} diferencias`);
diferencias.slice(0, 15).forEach((x) => console.log('  ' + x));
process.exit(diferencias.length ? 1 : 0);
