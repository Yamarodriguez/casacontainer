// Etiquetas de país (hreflang), pedidas y aprobadas por el usuario el 15-12-2026: dicen a Google qué
// página es la de cada país. Solo en la portada y en las 15 páginas de país, que son la misma página
// para lectores distintos; en las ciudades no (Tucumán no es la versión argentina de Madrid).
// Las 16 se citan entre sí, como pide Google; «x-default» es la portada, para el resto del mundo.
import site from '../data/site.json';
import { nombrePais } from './pais';

const CODIGO: Record<string, string> = { espana: 'ES', argentina: 'AR', mexico: 'MX', colombia: 'CO', chile: 'CL', peru: 'PE', ecuador: 'EC', uruguay: 'UY', paraguay: 'PY', bolivia: 'BO', venezuela: 'VE', panama: 'PA', 'costa-rica': 'CR', guatemala: 'GT', 'puerto-rico': 'PR' };
const dominio = `https://${site.dominio}`;
const VERSIONES = [
  { codigo: 'x-default', url: `${dominio}/` },
  ...Object.keys(nombrePais).map((s) => ({ codigo: `es-${CODIGO[s]}`, url: `${dominio}/${s}/` })),
];
const rutas = new Set(VERSIONES.map((v) => v.url.replace(dominio, '')));

export const versionesPorPais = (ruta: string) => (rutas.has(ruta) ? VERSIONES : []);
