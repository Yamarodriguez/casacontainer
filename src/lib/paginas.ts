// Todas las páginas de la web:
// - src/content/pages/: las de WordPress (las rehace `npm run extraer` desde el XML; no tocar a mano);
// - src/content/nuevas/: páginas nuevas (si algún día las hay), aparte para que regenerar desde el XML no las borre.
// Fuera las que en la web viva ya redirigen (cambios-aprobados.json → redirecciones): tienen 301 en netlify.toml.
import cambios from '../data/cambios-aprobados.json';

const redirigidas = new Set(Object.keys((cambios as any).redirecciones?.cambios ?? {}).map((u) => u.replace(/^\/|\/$/g, '')));

export const paginas: any[] = Object.values(
  import.meta.glob(['../content/pages/*.json', '../content/nuevas/*.json'], { eager: true }),
).map((m: any) => m.default).filter((p: any) => !redirigidas.has(p.slug));
