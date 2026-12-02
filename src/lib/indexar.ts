// Qué puede salir en Google.
// - sinIndexar: páginas que existen pero llevan noindex y no van al mapa ni a los menús
//   (cambios-aprobados.json → paginas_sin_indexar). En casacontainer, ninguna.
// - indexarWeb: el interruptor general (site.json → indexar), apagado hasta la Fase 7.
//   La auditoría de la Fase 4 (scripts/auditar-seo.mjs) compila una copia aparte con
//   AUDITORIA_INDEXAR=1 para ver la web como la verá Google, sin tocar site.json ni subir nada.
import cambios from '../data/cambios-aprobados.json';
import site from '../data/site.json';

export const sinIndexar = new Set<string>((cambios as any).paginas_sin_indexar?.paginas ?? []);
export const indexarWeb: boolean = site.indexar || process.env.AUDITORIA_INDEXAR === '1';
