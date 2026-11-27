const express = require('express');
const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream');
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
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const KNOWN_PAGES = new Map([
  ['index.html', 'index.html'],
  ['work.html', 'work.html'],
  ['about.html', 'about.html'],
  ['contact.html', 'contact.html'],
  ['casestudy1.html', 'casestudy1.html'],
  ['casestudy2.html', 'casestudy2.html'],
  ['casestudy3.html', 'casestudy3.html'],
  ['sitemap.html', 'sitemap.html'],
]);

const HOME_REDIRECT_PATHS = new Set([
  '/index',
  '/home',
  '/home.html',
  '/hw19',
  '/hw19/index.html',
  '/hw20',
  '/hw20/index.html',
]);

// Lightweight security & caching baseline headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Redirect trailing slashes (e.g. /work/ -> /work) so relative CSS, image, and Home links always resolve cleanly
app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && req.path.length > 1 && req.path.endsWith('/')) {
    const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    const trimmed = req.path.replace(/\/+$/, '') || '/';
    const target = trimmed.toLowerCase() === '/index.html' ? '/' : trimmed;
    return res.redirect(301, `${target}${query}`);
  }
  return next();
});

function hasMatchingEtag(ifNoneMatch, etag) {
  if (!ifNoneMatch) return false;
  return String(ifNoneMatch)
    .split(',')
    .map((tag) => tag.trim())
    .includes(etag);
}

// Send a static file with encoding-aware ETag, Vary, Cache-Control, and on-the-fly Brotli/Gzip compression
function sendOptimizedFile(req, res, filePath, cacheControl) {
  let stat;
  try {
    stat = fs.statSync(filePath);
    if (!stat.isFile()) return res.status(404).end();
  } catch {
    return res.status(404).end();
  }

  const ext = path.extname(filePath).toLowerCase();
  const isCompressible = COMPRESSIBLE_EXTS.has(ext) && stat.size > 1024;
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  let encoding = 'identity';
  if (isCompressible) {
    res.setHeader('Vary', 'Accept-Encoding');
    if (acceptEncoding.includes('br')) {
      encoding = 'br';
    } else if (acceptEncoding.includes('gzip')) {
      encoding = 'gzip';
    }
  }

  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}-${encoding}"`;
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', cacheControl);
  if (MIME_TYPES[ext]) {
    res.setHeader('Content-Type', MIME_TYPES[ext]);
  }

  if (hasMatchingEtag(req.headers['if-none-match'], etag)) {
    return res.status(304).end();
  }

  if (encoding !== 'identity') {
    res.setHeader('Content-Encoding', encoding);
  }

  if (req.method === 'HEAD') {
    if (encoding === 'identity') {
      res.setHeader('Content-Length', stat.size);
    }
    return res.status(200).end();
  }

  const readStream = fs.createReadStream(filePath);
  const onPipelineError = (err) => {
    if (!err || err.code === 'ERR_STREAM_PREMATURE_CLOSE') return;
    if (!res.headersSent) {
      res.status(500).end();
    } else if (!res.destroyed) {
      res.destroy();
    }
  };

  if (encoding === 'br') {
    const brotli = zlib.createBrotliCompress({
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
    });
    return pipeline(readStream, brotli, res, onPipelineError);
  }

  if (encoding === 'gzip') {
    const gzip = zlib.createGzip({ level: 6 });
    return pipeline(readStream, gzip, res, onPipelineError);
  }

  res.setHeader('Content-Length', stat.size);
  return pipeline(readStream, res, onPipelineError);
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

app.use('/css', createStaticHandler(path.join(__dirname, 'css'), 'no-cache'));
app.use('/js', createStaticHandler(path.join(__dirname, 'js'), 'no-cache'));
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

app.get('/sitemap.xml', (req, res) => {
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const baseUrl = process.env.APP_URL
    ? process.env.APP_URL.replace(/\/+$/, '')
    : `${proto}://${host}`;
  const pages = [
    { path: '/', priority: '1.0' },
    { path: '/work.html', priority: '0.9' },
    { path: '/about.html', priority: '0.8' },
    { path: '/contact.html', priority: '0.8' },
    { path: '/casestudy1.html', priority: '0.8' },
    { path: '/casestudy2.html', priority: '0.8' },
    { path: '/casestudy3.html', priority: '0.8' },
    { path: '/sitemap.html', priority: '0.4' },
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url>\n    <loc>${baseUrl}${p.path}</loc>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(xml);
});

app.get('/robots.txt', (req, res) => {
  sendOptimizedFile(req, res, path.join(__dirname, 'robots.txt'), 'public, max-age=3600');
});

app.get('/', (req, res) => {
  sendOptimizedFile(req, res, path.join(__dirname, 'index.html'), 'no-cache');
});

// Serve root HTML pages (supports /work.html, clean /work URLs, case-insensitive paths, and Home aliases)
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const lowerPath = req.path.toLowerCase();
  if (HOME_REDIRECT_PATHS.has(lowerPath)) {
    return res.redirect(301, '/');
  }
  const cleanPath = lowerPath.replace(/^\/+/, '');
  if (!cleanPath || cleanPath.includes('/') || cleanPath.includes('..') || cleanPath.startsWith('.')) {
    return next();
  }
  const candidate = cleanPath.endsWith('.html') ? cleanPath : `${cleanPath}.html`;
  const matchedFile = KNOWN_PAGES.get(candidate);
  if (matchedFile) {
    return sendOptimizedFile(req, res, path.join(__dirname, matchedFile), 'no-cache');
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found — Micah Samter | UX Portfolio</title>
  <link rel="icon" type="image/webp" href="/assets/aistudio/M_-_Grey_6dfc2334.webp">
  <link rel="apple-touch-icon" href="/assets/aistudio/M_-_Grey_6dfc2334.webp">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css" crossorigin="anonymous">
  <link rel="stylesheet" href="/css/about.css?v=2">
</head>
<body>
  <header class="site-header">
    <nav class="navbar navbar-expand-md navbar-light site-navbar" aria-label="Primary Navigation">
      <div class="container header-inner">
        <a class="navbar-brand brand-link" href="/" aria-label="Micah Samter — Home">
          <img class="brand-logo" src="/images/logo1.svg" alt="" aria-hidden="true" width="147" height="100" decoding="async">
        </a>

        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#primaryNavbar" aria-controls="primaryNavbar" aria-expanded="false" aria-label="Toggle primary navigation menu">
          <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>

        <div class="collapse navbar-collapse" id="primaryNavbar">
          <ul class="navbar-nav ml-auto nav-links">
            <li class="nav-item">
              <a class="nav-link" href="/">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/work.html">Work</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/about.html">About</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="/contact.html">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <main class="page-main not-found-main">
    <div class="not-found-inner">
      <h1 class="home-heading">Page not found</h1>
      <p class="home-lead not-found-lead">The page you requested could not be found.</p>
      <a class="btn btn-dark" role="button" href="/" aria-label="Return to Micah Samter Home page">Return Home</a>
    </div>
  </main>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-left">
        <a href="/" aria-label="Micah Samter — Return to Home page">
          <img class="footer-logo" src="/images/logo2.svg" alt="" aria-hidden="true" width="95" height="64" loading="lazy" decoding="async">
        </a>
        <div class="footer-meta">
          <p><a href="mailto:micah.samter@proton.me" aria-label="Email Micah Samter at micah.samter@proton.me">micah.samter@proton.me</a></p>
          <p>Micah Samter &copy; 2023. All Rights Reserved.</p>
        </div>
      </div>
      <ul class="social-list" aria-label="Social Links">
        <li>
          <a class="social-link" href="mailto:micah.samter@proton.me" aria-label="Email Micah Samter at micah.samter@proton.me" title="micah.samter@proton.me">
            <img class="social-icon" src="/images/mail.svg" alt="" aria-hidden="true" width="20" height="20" loading="lazy" decoding="async">
          </a>
        </li>
        <li>
          <a class="social-link" href="https://www.linkedin.com/in/micahsamter/" target="_blank" rel="noopener noreferrer" aria-label="Visit Micah Samter on LinkedIn (opens in a new tab)">
            <img class="social-icon" src="/images/linkedin.svg" alt="" aria-hidden="true" width="20" height="20" loading="lazy" decoding="async">
          </a>
        </li>
        <li>
          <a class="social-link" href="https://github.com/msamter" target="_blank" rel="noopener noreferrer" aria-label="Visit Micah Samter on GitHub (opens in a new tab)">
            <img class="social-icon" src="/images/github.svg" alt="" aria-hidden="true" width="20" height="20" loading="lazy" decoding="async">
          </a>
        </li>
      </ul>
    </div>
  </footer>
  <script src="https://cdn.jsdelivr.net/npm/jquery@3.5.1/dist/jquery.slim.min.js" crossorigin="anonymous" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js" crossorigin="anonymous" defer></script>
</body>
</html>`);
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
