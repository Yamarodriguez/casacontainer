// SEO que ya tenía cada página en la web viva (src/data/seo.json, sacado de
// referencia/ con scripts/seo-desde-referencia.mjs): título, descripción, noindex y
// lo que se ve al compartir. La imagen para compartir apuntaba a wp-content: se
// cambia por la copia propia de /img/.
// seo-aprobado.json: títulos o descripciones nuevos si el usuario los aprueba algún
// día. Hoy está vacío: se mantienen los de ahora (decisión del usuario).
import seo from '../data/seo.json';
import aprobado from '../data/seo-aprobado.json';
import imagenes from '../data/imagenes.json';

const nuevos = aprobado.paginas as Record<string, { titulo: string; descripcion: string }>;

export function seoDe(slug: string) {
  const s = (seo as Record<string, any>)[slug] ?? {};
  const n = nuevos[slug];
  if (n) {
    const base = seoBase(s);
    return { ...base, titulo: n.titulo, descripcion: n.descripcion, ogTitulo: n.titulo, ogDescripcion: n.descripcion };
  }
  return seoBase(s);
}

// Yoast guardaba algunos textos para compartir con entidades HTML (&nbsp;, [&hellip;]):
// se pasan a su carácter para que no salgan escritas tal cual al compartir. El texto no cambia.
const decodificar = (t?: string) => (t ?? '')
  .replace(/&nbsp;/g, ' ').replace(/&hellip;/g, '…').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function seoBase(s: any) {
  let imagen = '';
  const og = s.og?.imagen as string | undefined;
  if (og) {
    const ruta = og.replace(/^https?:\/\/[^/]+\/wp-content\/uploads\//, '/img/');
    if ((imagenes as Record<string, unknown>)[ruta]) imagen = ruta;
  }
  return {
    titulo: s.titulo as string | undefined,
    descripcion: s.descripcion as string | undefined,
    noindex: /noindex/.test(s.robots || ''),
    ogTitulo: decodificar(s.og?.titulo) || undefined,
    ogDescripcion: decodificar(s.og?.descripcion) || undefined,
    imagen,
  };
}
