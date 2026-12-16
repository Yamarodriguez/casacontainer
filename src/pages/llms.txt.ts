// /llms.txt: resumen del sitio en texto plano para los buscadores con IA (llmstxt.org).
// Sale de las mismas páginas y del mismo SEO que la web: nada escrito a mano.
// Grupos por el menú de cada página (en WordPress cada país tiene su menú). Cada línea
// lleva la descripción de Google de la página (la de ahora, de Yoast).
import type { APIRoute } from 'astro';
import site from '../data/site.json';
import seo from '../data/seo.json';
import { paginas as todas } from '../lib/paginas';

const D = `https://${site.dominio}`;
const S0 = seo as Record<string, { titulo?: string; descripcion?: string }>;
// Sin los ✅ de las descripciones de Yoast (aprobado el 02-12-2026): solo aquí, la web no cambia
const sinAdornos = (d?: string) => d?.replace(/\s*✅\s*/g, ' ').replace(/\s+,/g, ',').replace(/\s{2,}/g, ' ').trim();
const S = Object.fromEntries(Object.entries(S0).map(([k, v]) => [k, { ...v, descripcion: sinAdornos(v.descripcion) }]));
const nombreMenu: Record<string, string> = { espana: 'España', 'provincias-espana': 'España', argentina: 'Argentina', mexico: 'México', colombia: 'Colombia', chile: 'Chile', peru: 'Perú', ecuador: 'Ecuador', uruguay: 'Uruguay', paraguay: 'Paraguay', bolivia: 'Bolivia', venezuela: 'Venezuela', panama: 'Panamá', 'costa-rica': 'Costa Rica', guatemala: 'Guatemala', 'puerto-rico': 'Puerto Rico' };

export const GET: APIRoute = () => {
  const paginas = todas.filter((p: any) => !p.legal);
  const linea = (p: any) => {
    const h1 = p.blocks.find((b: any) => b.type === 'heading' && b.tag === 'h1')?.text || p.title;
    const d = S[p.slug]?.descripcion || (p.nueva ? p.meta_description : undefined);
    return `- [${h1.replace(/\s+/g, ' ').trim()}](${p.url})${d ? `: ${d}` : ''}`;
  };
  const inicio = paginas.find((p: any) => p.slug === 'index');
  const l: string[] = [`# ${site.nombre}`, ''];
  if (S.index?.descripcion) l.push(`> ${S.index.descripcion}`, '');
  if (inicio) l.push('## Inicio', '', linea(inicio), '');
  const grupos = new Map<string, any[]>();
  for (const p of paginas) {
    if (p.slug === 'index') continue;
    const g = nombreMenu[p.menu] ? `Casas contenedor en ${nombreMenu[p.menu]}` : 'Casas contenedor: más páginas';
    (grupos.get(g) ?? grupos.set(g, []).get(g)!).push(p);
  }
  const orden = [...grupos.keys()].sort((a, b) => (a.includes(':') ? -1 : b.includes(':') ? 1 : a.localeCompare(b)));
  for (const g of orden) l.push(`## ${g}`, '', ...grupos.get(g)!.sort((a, b) => a.slug.localeCompare(b.slug)).map(linea), '');
  l.push('## Opcional', '', `- [Aviso legal](${D}/aviso-legal/)`, `- [Política de privacidad](${D}/politica-de-privacidad/)`, `- [Política de cookies](${D}/politica-de-cookies/)`, `- [Mapa del sitio](${D}/sitemap.xml)`, '');
  return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
