// País de cada página, según su menú (en WordPress cada país tiene su menú).
// «provincias-espana» (solo Valencia) cuenta como España.
export const nombrePais: Record<string, string> = { espana: 'España', argentina: 'Argentina', mexico: 'México', colombia: 'Colombia', chile: 'Chile', peru: 'Perú', ecuador: 'Ecuador', uruguay: 'Uruguay', paraguay: 'Paraguay', bolivia: 'Bolivia', venezuela: 'Venezuela', panama: 'Panamá', 'costa-rica': 'Costa Rica', guatemala: 'Guatemala', 'puerto-rico': 'Puerto Rico' };

/** Slug de la página del país (coincide con el nombre de su menú), o undefined si la página no es de un país */
export function paisDe(menu?: string): string | undefined {
  const m = menu === 'provincias-espana' ? 'espana' : menu;
  return m && nombrePais[m] ? m : undefined;
}

/** Nombre corto de una página: el comienzo de su título de Google («Casas contenedores Tucumán - …» → «Casas contenedores Tucumán») */
export const nombreCorto = (titulo: string) => titulo.split(' - ')[0].trim();
