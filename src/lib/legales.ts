// Textos de las 3 páginas legales: los originales de la web viva (en el XML están vacías
// porque las pintaba el plugin Adapta RGPD). Salen de src/data/legales.json
// (scripts/legales-desde-referencia.mjs). No se redacta nada nuevo.
import legales from '../data/legales.json';

export function textoLegal(slug: string): string | null {
  const t = (legales as Record<string, string>)[slug];
  return t && !slug.startsWith('_') ? t : null;
}
