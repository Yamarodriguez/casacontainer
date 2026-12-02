// Migas de pan (visibles arriba de cada página y en los datos estructurados): Inicio › sección › página.
// La sección sale del menú real de la página: el apartado de arriba del que cuelga, si tiene página propia.
import menus from '../data/menus.json';
import { paisDe, nombrePais } from './pais';

export type Miga = { nombre: string; url: string };
const DOMINIO = 'https://casacontainer.info';
const rel = (u: string) => u.replace(/^https?:\/\/[^/]+/, '') || '/';

function seccionDe(ruta: string, menu?: string): { nombre: string; url: string } | undefined {
  const arbol = (menus as Record<string, any[]>)[menu || 'principal'] ?? (menus as any).principal;
  const contiene = (i: any): boolean => (i.children ?? []).some((c: any) => rel(c.url) === ruta || contiene(c));
  for (const top of arbol) {
    if (!contiene(top)) continue;
    const u = rel(top.url);
    if (u === '#' || u === ruta || u === '/') return undefined;
    return { nombre: top.label, url: `${DOMINIO}${u}` };
  }
  return undefined;
}

export function migasDe(url: string, nombre: string, menu?: string): Miga[] {
  const inicio = { nombre: 'Inicio', url: `${DOMINIO}/` };
  const ruta = rel(url);
  if (ruta === '/') return [inicio];
  // Las ciudades cuelgan de la página de su país (aprobado el 02-12-2026: cambios-aprobados.json → migas_visibles)
  const pais = paisDe(menu);
  const seccion = seccionDe(ruta, menu) ?? (pais && ruta !== `/${pais}/` ? { nombre: nombrePais[pais], url: `${DOMINIO}/${pais}/` } : undefined);
  return seccion ? [inicio, seccion, { nombre, url }] : [inicio, { nombre, url }];
}
