// Diseño del 15-12-2026 (aprobado por el usuario con la muestra de la portada). Las páginas siguen
// siendo el árbol de Elementor con sus mismos elementos y en el mismo orden; aquí se decide QUÉ ES
// cada sección (portada, modelos, precios, permisos…) mirando qué lleva dentro, y se le pone una
// clase «d-…». El aspecto de cada clase está en public/diseno/web.css.
import medidas from '../data/imagenes.json';

const SIGLA: Record<string, string> = { image: 'I', 'text-editor': 'T', button: 'B', spacer: '', divider: '', toggle: 'FAQ', google_maps: 'MAPA', video: 'V', tabs: 'TABS', 'image-gallery': 'GAL', 'eael-contact-form-7': 'FORM' };

/** Lo que lleva dentro un elemento, en corto: «S[h2 T|I B]» = dos columnas, título y texto a un lado, foto y botón al otro */
export function firma(n: any): string {
  if (n.t === 'w') return n.b === undefined ? '' : n.wt === 'heading' ? n.tag || 'div' : SIGLA[n.wt] ?? n.wt;
  const dentro = n.hijos.map(firma).filter(Boolean);
  return n.t === 's' ? (dentro.length ? `S[${dentro.join('|')}]` : '') : dentro.join(' ');
}

const TARJETA = /^(h3 I|I h3|h3 I h3)$/;
const RECETAS: [RegExp, string][] = [
  [/^S\[(h1|h1 S\[.*)\]$/, 'd-titulo'],
  [/S\[h3 I\|h3 I/, 'd-modelos d-gris'],
  [/^S\[S\[h2 T\|I T B\]\]$/, 'd-precios'],
  [/^S\[S\[h2 T\|I B\]\]$/, 'd-precios'],
  [/^S\[h2 T\|I B\]$/, 'd-catalogo d-chapa'],
  [/^S\[h2 T\]$/, 'd-entrada'],
  [/^S\[T I B\|h3 I T B\]$/, 'd-dentro'],
  [/^S\[h2 I p T B\|h2 I p T B\]$/, 'd-gemelas d-gris'],
  [/^S\[(h2 I T B|h2 I p B|h2 p I B)\|(h2 I T B|h2 I p B|h2 p I B)\]$/, 'd-gemelas'],
  [/^S\[h2 T I\|T T\]$/, 'd-permisos'],
  [/^S\[T p B\]$/, 'd-sigue'],
  [/^S\[(S\[)?h2 I\|T T B/, 'd-empresas d-gris'],
  [/^S\[(p )?h2 T T\|I (p )?B\]$/, 'd-guia'],
  [/^S\[h2 S\[T\|T\] p B T\]$/, 'd-ventajas d-gris'],
  [/^S\[h2 h3 T B\|p h2 T B\]$/, 'd-final d-chapa'],
  [/^S\[p FAQ\]$/, 'd-faq'],
  [/^S\[(h2 )?MAPA\]$/, 'd-mapa d-gris'],
  [/^S\[(h2 )?TABS\]$/, 'd-ciudades d-gris'],
  [/FORM/, 'd-formulario'],
  [/^S\[p S\[T\|T\] S\[T\]\]$/, 'd-intro'],
];

/** Clases de una sección principal. `anterior` y `siguiente` son las firmas de sus vecinas con contenido. */
export function recetaDe(n: any, siguiente = '', lista = false): string {
  const f = firma(n);
  if (!f) return 'd-nada';
  if (lista) return 'd-ciudades d-gris';
  if (/^S\[h2\]$/.test(f)) return /MAPA|TABS/.test(siguiente) ? 'd-solo d-gris' : /^S\[T(\|T)*\]$/.test(siguiente) ? 'd-solo d-gris' : 'd-solo';
  for (const [re, clase] of RECETAS) if (re.test(f)) return clase;
  return 'd-suelta';
}

/** Clases de las secciones y columnas de dentro: cuántas columnas con contenido hay */
export function interior(n: any): string {
  if (n.t === 'w') return '';
  if (!firma(n)) return 'd-nada';
  if (n.t !== 's') return '';
  return `d-c${n.hijos.filter((h: any) => firma(h)).length}`;
}

/**
 * Tarjetas de modelos: las filas del original (4, 4, 4, 4 y 3) pasan a ser una sola rejilla.
 * Se reparten entre filas de 4 (grandes) y de 5 para que la última no quede coja.
 */
export function tarjetas(n: any): Map<string, string> {
  const ids: string[] = [];
  const ver = (x: any) => { if (x.t === 'w') return; if (x.t === 'k' && x !== n.hijos[0] && TARJETA.test(firma(x))) ids.push(x.id); else x.hijos.forEach(ver); };
  ver(n);
  const N = ids.length;
  let grandes = [8, 4, 12, 16, 0, 20].find((g) => g <= N && (N - g) % 5 === 0);
  if (grandes === undefined) grandes = N;
  return new Map(ids.map((id, i) => [id, i < grandes! ? 'd-tarjeta d-g4' : 'd-tarjeta d-g5']));
}

/** Fotos pequeñas o recortadas sobre blanco: se enseñan a su tamaño, sin estirarlas */
export const esChica = (src = '') => { const m = (medidas as Record<string, { w: number; h: number }>)[src]; return !m || m.w < 480 || m.h / m.w > 1.2; };
