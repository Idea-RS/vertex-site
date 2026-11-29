// Serves dist/ the way Vercel serves a static build, for checks that care about transfer size (Lighthouse): brotli for
// text, /assets/* cached for a year, a directory answers with its index.html, and vercel.json's redirects (only the
// literal and `:name(a|b)` sources this site uses). `vite preview` sends files uncompressed, so it under-reports.
//
// node scripts/checks/serve.cjs [port=4180] [dir=dist]
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = Number(process.argv[2] || 4180);
const ROOT = path.resolve(process.argv[3] || path.join(__dirname, '../../dist'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.mjs': 'text/javascript' };
const TEXT = /^(text\/|application\/(json|xml)|image\/svg)/;
const vercel = JSON.parse(fs.readFileSync(path.join(__dirname, '../../vercel.json'), 'utf8'));
const rules = (vercel.redirects || []).map((r) => {
  const names = [];
  const re = new RegExp(`^${r.source.replace(/[.]/g, '\\.').replace(/:(\w+)\(([^)]+)\)/g, (_, n, alt) => { names.push(n); return `(${alt})`; })}$`);
  return { re, names, dest: r.destination, status: r.statusCode || (r.permanent ? 308 : 307) };
});

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  for (const r of rules) {
    const m = url.pathname.match(r.re);
    if (!m) continue;
    let dest = r.dest;
    r.names.forEach((n, i) => { dest = dest.replace(`:${n}`, m[i + 1]); });
    res.writeHead(r.status, { Location: dest });
    return res.end();
  }
  let file = path.join(ROOT, decodeURIComponent(url.pathname));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('not found'); }
  const type = TYPES[path.extname(file)] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Cache-Control': url.pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate' };
  let body = fs.readFileSync(file);
  if (TEXT.test(type) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
    body = zlib.brotliCompressSync(body);
    headers['Content-Encoding'] = 'br';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}).listen(PORT, () => console.log(`serving ${ROOT} on http://localhost:${PORT}`));
