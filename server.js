const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));

app.get('/favicon.ico', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'assets', 'aistudio', 'M_-_Grey_6dfc2334.webp'));
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const cleanPath = req.path.replace(/^\/+/, '');
  if (!cleanPath || !cleanPath.endsWith('.html') || cleanPath.includes('/') || cleanPath.includes('..')) {
    return next();
  }
  const filePath = path.join(__dirname, cleanPath);
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
