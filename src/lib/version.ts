// Versión de los ficheros de /original/ (estilos y web.js) para la caché del navegador.
// netlify.toml guarda /original/* 7 días; si se retoca mejoras.css o web.js, el visitante
// habitual vería el diseño viejo hasta 7 días. Con ?v=<huella del contenido> la dirección
// cambia sola cuando cambia el fichero, y el navegador baja el nuevo (estudio SEO del 04-12-2026).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const cache = new Map<string, string>();

export function conVersion(ruta: string): string {
  let v = cache.get(ruta);
  if (v === undefined) {
    try {
      const datos = fs.readFileSync(path.join(process.cwd(), 'public', ruta));
      v = crypto.createHash('md5').update(datos).digest('hex').slice(0, 8);
    } catch {
      v = '';
    }
    cache.set(ruta, v);
  }
  return v ? `${ruta}?v=${v}` : ruta;
}
