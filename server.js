const express = require('express');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.svg', '.json', '.xml', '.txt']);
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

// Lightweight security & caching baseline headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Send a static file with ETag, Cache-Control, and on-the-fly Brotli/Gzip compression
function sendOptimizedFile(req, res, filePath, cacheControl) {
  let stat;
  try {
    stat = fs.statSync(filePath);
    if (!stat.isFile()) return res.status(404).end();
  } catch {
    return res.status(404).end();
  }

  const ext = path.extname(filePath).toLowerCase();
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', cacheControl);
  if (MIME_TYPES[ext]) {
    res.setHeader('Content-Type', MIME_TYPES[ext]);
  }

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }

  if (req.method === 'HEAD') {
    return res.status(200).end();
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const shouldCompress = COMPRESSIBLE_EXTS.has(ext) && stat.size > 1024;

  if (shouldCompress && acceptEncoding.includes('br')) {
    res.setHeader('Content-Encoding', 'br');
    res.setHeader('Vary', 'Accept-Encoding');
    const stream = fs.createReadStream(filePath);
    const brotli = zlib.createBrotliCompress({
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
    });
    stream.on('error', () => res.status(500).end());
    return stream.pipe(brotli).pipe(res);
  }

  if (shouldCompress && acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    const stream = fs.createReadStream(filePath);
    const gzip = zlib.createGzip({ level: 6 });
    stream.on('error', () => res.status(500).end());
    return stream.pipe(gzip).pipe(res);
  }

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => res.status(500).end());
  return stream.pipe(res);
}

// Static asset directories with caching & compression
function createStaticHandler(rootDir, cacheControl) {
  const resolvedRoot = path.resolve(rootDir);
  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return next();
    }
    let decoded;
    try {
      decoded = decodeURIComponent(req.path);
    } catch {
      return res.status(400).send('Bad Request');
    }
    const targetPath = path.resolve(resolvedRoot, '.' + decoded);
    if (!targetPath.startsWith(resolvedRoot + path.sep)) {
      return res.status(403).send('Forbidden');
    }
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
      return sendOptimizedFile(req, res, targetPath, cacheControl);
    }
    return next();
  };
}

app.use('/css', createStaticHandler(path.join(__dirname, 'css'), 'public, max-age=3600, stale-while-revalidate=86400'));
app.use('/images', createStaticHandler(path.join(__dirname, 'images'), 'public, max-age=604800, stale-while-revalidate=86400'));
app.use('/assets', createStaticHandler(path.join(__dirname, 'public', 'assets'), 'public, max-age=604800, stale-while-revalidate=86400'));

app.get('/favicon.ico', (req, res) => {
  sendOptimizedFile(
    req,
    res,
    path.join(__dirname, 'public', 'assets', 'aistudio', 'M_-_Grey_6dfc2334.webp'),
    'public, max-age=604800, stale-while-revalidate=86400'
  );
});

app.get('/', (req, res) => {
  sendOptimizedFile(req, res, path.join(__dirname, 'index.html'), 'no-cache');
});

// Serve root HTML pages (supports both /work.html and clean /work URLs)
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const cleanPath = req.path.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleanPath || cleanPath.includes('/') || cleanPath.includes('..') || cleanPath.startsWith('.')) {
    return next();
  }
  const candidate = cleanPath.endsWith('.html') ? cleanPath : `${cleanPath}.html`;
  const filePath = path.join(__dirname, candidate);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return sendOptimizedFile(req, res, filePath, 'no-cache');
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found — Micah Samter</title>
  <link rel="icon" type="image/webp" href="/assets/aistudio/M_-_Grey_6dfc2334.webp">
  <link rel="stylesheet" href="/css/about.css">
</head>
<body>
  <main class="page-main" style="display:flex;align-items:center;justify-content:center;padding:48px 24px;text-align:center;">
    <div>
      <h1 class="home-heading">Page not found</h1>
      <p class="home-lead" style="margin:0 auto 24px;">The page you requested could not be found.</p>
      <a class="btn btn-primary" href="/">Return Home</a>
    </div>
  </main>
</body>
</html>`);
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
