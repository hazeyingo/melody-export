'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg']);

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let reqPath = '/';
  let allowEditor = !process.env.K_SERVICE;
  try {
    const parsed = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    reqPath = decodeURIComponent(parsed.pathname);
    if (parsed.searchParams.has('duzenle') || parsed.searchParams.has('edit')) {
      allowEditor = true;
    }
  } catch {
    reqPath = '/';
  }

  if (reqPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"status":"ok"}');
    return;
  }

  if (reqPath === '/') reqPath = '/index.html';

  const safeRel = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^[/\\]+/, '');
  let filePath = path.join(ROOT, safeRel);

  if (!filePath.startsWith(ROOT) || safeRel.startsWith('.')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      if (!path.extname(safeRel)) {
        filePath = path.join(ROOT, 'index.html');
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = ext === '.html'
      ? 'no-cache'
      : 'public, max-age=86400';

    const headers = {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff'
    };

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const shouldGzip = COMPRESSIBLE.has(ext) && /\bgzip\b/i.test(acceptEncoding);

    if (shouldGzip) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
    }

    if (path.basename(filePath) === 'index.html' && !allowEditor) {
      fs.readFile(filePath, 'utf8', (readErr, htmlText) => {
        if (readErr) {
          res.writeHead(500);
          res.end();
          return;
        }
        const pubHtml = htmlText.replace('<body>', '<body class="is-published-site">');
        res.writeHead(200, headers);
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        if (shouldGzip) {
          zlib.gzip(Buffer.from(pubHtml, 'utf8'), (zErr, buf) => {
            res.end(zErr ? pubHtml : buf);
          });
        } else {
          res.end(pubHtml);
        }
      });
      return;
    }

    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });

    if (shouldGzip) {
      stream.pipe(zlib.createGzip()).pipe(res);
    } else {
      stream.pipe(res);
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
