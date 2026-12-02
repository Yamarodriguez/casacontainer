// Sirve la copia descargada de la web de ahora (referencia/ + estilos-wordpress/ + public/img)
// en http://localhost:4400, para compararla con la nueva. Solo para mirar: no se publica.
// Uso: node scripts/servidor-viejo.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const P = process.cwd();
const tipos = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
const sinDominio = (t) => t.replace(/https?:\/\/(www\.)?casacontainer\.info/g, '');

http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f;
  if (u.startsWith('/wp-content/uploads/elementor/')) f = path.join(P, 'estilos-wordpress/uploads/elementor', u.slice(30));
  else if (u.startsWith('/wp-content/uploads/')) {
    f = path.join(P, 'public/img', u.slice(20));
    // Solo se bajaron las fotos a tamaño completo: «foto-300x200.jpg» → «foto.jpg»
    if (!fs.existsSync(f)) f = f.replace(/-\d+x\d+(\.\w+)$/, '$1');
  } else if (u.startsWith('/wp-content/')) f = path.join(P, 'estilos-wordpress', u.slice(12));
  else if (u.startsWith('/wp-includes/')) f = path.join(P, 'estilos-wordpress/includes', u.slice(13));
  else {
    const slug = u.replace(/^\/|\/$/g, '') || 'index';
    f = path.join(P, 'referencia', slug + '.html');
    if (fs.existsSync(f)) {
      // Sin scripts de fuera; las fotos sin «srcset» (se piden por su tamaño completo)
      const h = sinDominio(fs.readFileSync(f, 'utf8')).replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*><\/script>/g, '');
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(h);
    }
  }
  if (f && fs.existsSync(f) && fs.statSync(f).isFile()) {
    const ext = path.extname(f).toLowerCase();
    res.writeHead(200, { 'content-type': tipos[ext] || 'application/octet-stream' });
    if (ext === '.css') return res.end(sinDominio(fs.readFileSync(f, 'utf8')));
    return fs.createReadStream(f).pipe(res);
  }
  res.writeHead(404); res.end();
}).listen(4400, () => console.log('Web de ahora (copia) en http://localhost:4400'));
