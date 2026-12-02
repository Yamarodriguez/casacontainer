// Negritas en las palabras clave de los textos (pedido el 02-12-2026). No cambia ninguna
// palabra: solo envuelve en <strong> la primera vez que sale cada palabra clave en un bloque
// de texto, como mucho `por_parrafo` por párrafo. Se salta los párrafos que ya traen
// negritas del original y lo que va dentro de enlaces. Ajustes: cambios-aprobados.json → negritas.
import cambios from '../data/cambios-aprobados.json';
import seo from '../data/seo.json';

const cfg = (cambios as any).negritas ?? { activo: false, palabras: [], por_parrafo: 2 };
const S = seo as Record<string, { descripcion?: string }>;
const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const L = '[\\p{L}\\p{N}]';

// La palabra clave de la página: lo primero de su descripción de Google («Casa container Tucumán, ✅ …»)
function claveDePagina(pagina: string): string | null {
  const d = (S[pagina]?.descripcion || '').split(/[,✅|-]/)[0].trim();
  return d.length >= 8 && d.split(/\s+/).length <= 6 ? d : null;
}

const cache = new Map<string, RegExp | null>();
function patron(pagina: string): RegExp | null {
  if (cache.has(pagina)) return cache.get(pagina)!;
  const lista = [...new Set([claveDePagina(pagina), ...(cfg.palabras as string[])].filter(Boolean) as string[])]
    .sort((a, b) => b.length - a.length);
  const re = lista.length ? new RegExp(`(?<!${L})(${lista.map(escapar).join('|')})(?!${L})`, 'giu') : null;
  cache.set(pagina, re);
  return re;
}

export function negritas(html: string, pagina: string): string {
  if (!cfg.activo || !html) return html;
  const re = patron(pagina);
  if (!re) return html;
  const usadas = new Set<string>();
  return html.replace(/<(p|li)\b([^>]*)>([\s\S]*?)<\/\1>/g, (todo, tag, attrs, dentro) => {
    if (/<(strong|b|h[1-6])\b/i.test(dentro)) return todo;
    let puestas = 0, enEnlace = 0;
    const partes = dentro.split(/(<[^>]+>)/);
    for (let i = 0; i < partes.length; i++) {
      const t = partes[i];
      if (t.startsWith('<')) { if (/^<a\b/i.test(t)) enEnlace++; else if (/^<\/a>/i.test(t)) enEnlace = Math.max(0, enEnlace - 1); continue; }
      if (enEnlace || puestas >= cfg.por_parrafo) continue;
      partes[i] = t.replace(re, (m: string) => {
        const k = m.toLowerCase();
        if (puestas >= cfg.por_parrafo || usadas.has(k)) return m;
        usadas.add(k); puestas++;
        return `<strong>${m}</strong>`;
      });
    }
    return `<${tag}${attrs}>${partes.join('')}</${tag}>`;
  });
}
