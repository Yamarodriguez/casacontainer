// robots.txt: las mismas reglas que tenía WordPress (Yoast: no se bloquea nada), con el mapa nuevo.
// (La regla de WP-Optimize sobre un .json de wp-content ya no aplica.)
// Mientras el interruptor esté apagado (hasta la Fase 7) no se anuncia el mapa: las
// páginas llevan noindex y Google tiene que poder leerlas para verlo, así que no
// se bloquea nada.
import site from '../data/site.json';
import { indexarWeb } from '../lib/indexar';

export function GET() {
  const lineas = [
    'User-agent: *',
    'Disallow:',
  ];
  if (indexarWeb) lineas.push('', `Sitemap: https://${site.dominio}/sitemap.xml`);
  return new Response(lineas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
