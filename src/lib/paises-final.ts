// Final de las páginas sin los enlaces a los demás países (pedido y aprobado por el usuario el
// 15-12-2026: «quitar los enlaces al final de todos los países, solo dejar los de España»).
// Qué secciones se quitan, en cambios-aprobados.json → paises_final. Los países siguen en el menú.
import cambios from '../data/cambios-aprobados.json';

const cfg = (cambios as any).paises_final as { activo: boolean; quitar: Record<string, string[]>; portada: { titulo: string; seccion: string; pestanas: string; dejar: string; texto: string; enlace: string } };

export function quitarPaises(data: any): { secciones: any[]; blocks: any[] } {
  const blocks = [...(data.blocks ?? [])];
  if (!cfg?.activo || !data.elementor?.length) return { secciones: data.elementor ?? [], blocks };
  const fuera = new Set(cfg.quitar[data.slug] ?? []);
  const secciones = data.elementor.filter((n: any) => !fuera.has(n.id));
  if (data.slug === 'index') {
    const b = (id: string) => { const buscar = (x: any): any => (x.t === 'w' ? (x.id === id ? x : undefined) : x.hijos.map(buscar).find(Boolean)); return secciones.map(buscar).find(Boolean)?.b; };
    const t = b(cfg.portada.titulo), p = b(cfg.portada.pestanas);
    if (t === undefined || p === undefined) throw new Error('paises_final: no encuentro el título o las pestañas de la portada');
    blocks[t] = { ...blocks[t], text: cfg.portada.texto, html: cfg.portada.texto, href: cfg.portada.enlace };
    blocks[p] = { ...blocks[p], items: blocks[p].items.filter((x: any) => x.title === cfg.portada.dejar) };
  }
  return { secciones, blocks };
}

/** Listas de ciudades de las páginas de país (columnas solo de texto que van detrás de «Casa container en …:») */
export function listasDeCiudades(secciones: any[], firmas: string[]): Set<string> {
  const ids = new Set<string>();
  let detras = false;
  secciones.forEach((n, i) => {
    if (!firmas[i]) return;
    if (/^S\[h2\]$/.test(firmas[i])) { detras = i > 10; return; }
    if (detras && /^S\[T(\|T)*\]$/.test(firmas[i])) ids.add(n.id); else detras = false;
  });
  return ids;
}
