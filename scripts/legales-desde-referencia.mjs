// Fase 2: el texto de las 3 legales tal cual lo publica hoy la web viva (plugin Adapta RGPD),
// porque en el XML están vacías. Sale de referencia/<slug>.html (div.entry) → src/data/legales.json.
// No se redacta nada: es el texto original con los enlaces del dominio hechos relativos.
import fs from 'node:fs';

const SLUGS = ['aviso-legal', 'politica-de-privacidad', 'politica-de-cookies'];
const salida = { _nota: 'Texto original de la web viva (referencia/), sin cambios. Lo rehace scripts/legales-desde-referencia.mjs.' };

function bloque(h, inicio) {
  // Desde el <div class="entry clr"> hasta su </div> (contando los div anidados)
  const re = /<div\b[^>]*>|<\/div>/gi; re.lastIndex = inicio; let n = 0, m;
  while ((m = re.exec(h))) { n += m[0][1] === '/' ? -1 : 1; if (n === 0) return h.slice(h.indexOf('>', inicio) + 1, m.index); }
  return '';
}
for (const s of SLUGS) {
  const h = fs.readFileSync(`referencia/${s}.html`, 'utf8');
  const i = h.search(/<div class="entry clr"[^>]*>/);
  if (i < 0) throw new Error(`${s}: no encuentro el texto`);
  const html = bloque(h, i)
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '')
    .replace(/https?:\/\/(www\.)?casacontainer\.info(?=\/)/g, '')
    .replace(/\s(class|id|style|data-[\w-]+)="[^"]*"/g, '')
    .replace(/\n\s*\n+/g, '\n').trim();
  salida[s] = html;
  console.log(`${s}: ${html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length} caracteres de texto`);
}
fs.writeFileSync('src/data/legales.json', JSON.stringify(salida, null, 1) + '\n');
