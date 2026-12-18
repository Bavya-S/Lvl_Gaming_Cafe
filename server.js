import compression from 'compression';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');
app.use(compression({ threshold: 512 }));
app.use((_, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

const portArgIdx = process.argv.findIndex(a => a === '--port' || a.startsWith('--port='));
const cliPort = portArgIdx === -1
  ? NaN
  : Number(process.argv[portArgIdx].includes('=') ? process.argv[portArgIdx].split('=')[1] : process.argv[portArgIdx + 1]);
const PORT = cliPort || Number(process.env.PORT) || 3000;

const setAssetCacheHeaders = (res, filePath) => {
  const rel = path.relative(__dirname, filePath).replace(/\\/g, '/');
  if (rel.endsWith('.html')) {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  } else if (rel.startsWith('assets/fonts/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (rel.startsWith('assets/games/web/') || rel.startsWith('assets/games/poster/')) {
    res.setHeader('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=86400');
  } else if (rel.startsWith('assets/') || rel.startsWith('public/assets/') || rel.startsWith('src/assets/')) {
    res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  } else if (rel.startsWith('css/') || rel.startsWith('js/')) {
    res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  }
};

const staticOpts = {
  extensions: ['html'],
  etag: true,
  setHeaders: setAssetCacheHeaders,
};

app.use(express.static(path.join(__dirname, 'public'), staticOpts));
app.use(express.static(__dirname, staticOpts));

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`LVL Gaming Café server running at http://0.0.0.0:${PORT}`);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500).unref();
  });
}
