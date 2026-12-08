// public/favicon.ico con el icono de la web (el de WordPress: cropped-container-casa, 32 y 192 px).
// Sin este fichero, Netlify responde a /favicon.ico con su propio icono (estudio SEO del 04-12-2026);
// la web vieja mandaba /favicon.ico al PNG de 32 px. El .ico lleva dentro los PNG tal cual.
// Uso: node scripts/favicon-ico.mjs
import fs from 'node:fs';

const tamanos = [32, 192];
const pngs = tamanos.map((t) => fs.readFileSync(`public/img/2023/09/cropped-container-casa-${t}x${t}.png`));
for (const [i, png] of pngs.entries()) {
  const ancho = png.readUInt32BE(16), alto = png.readUInt32BE(20);
  if (ancho !== tamanos[i] || alto !== tamanos[i]) throw new Error(`El PNG de ${tamanos[i]} px mide ${ancho}x${alto}`);
}
const cabecera = Buffer.alloc(6);
cabecera.writeUInt16LE(0, 0); // reservado
cabecera.writeUInt16LE(1, 2); // tipo: icono
cabecera.writeUInt16LE(pngs.length, 4);
let desplazamiento = 6 + 16 * pngs.length;
const entradas = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(tamanos[i] >= 256 ? 0 : tamanos[i], 0);
  e.writeUInt8(tamanos[i] >= 256 ? 0 : tamanos[i], 1);
  e.writeUInt8(0, 2); // sin paleta
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); // planos
  e.writeUInt16LE(32, 6); // bits por píxel
  e.writeUInt32LE(png.length, 8);
  e.writeUInt32LE(desplazamiento, 12);
  desplazamiento += png.length;
  return e;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([cabecera, ...entradas, ...pngs]));
console.log(`public/favicon.ico: ${tamanos.join(' y ')} px, ${desplazamiento} bytes`);
