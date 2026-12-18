import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const portArgIdx = process.argv.findIndex(a => a === '--port' || a.startsWith('--port='));
const cliPort = portArgIdx === -1
  ? NaN
  : Number(process.argv[portArgIdx].includes('=') ? process.argv[portArgIdx].split('=')[1] : process.argv[portArgIdx + 1]);
const PORT = cliPort || Number(process.env.PORT) || 3000;

app.use(
  express.static(path.join(__dirname, 'public'), {
    extensions: ['html'],
  })
);

app.use(
  express.static(__dirname, {
    extensions: ['html'],
  })
);

const server = app.listen(PORT, () => {
  console.log(`LVL Gaming Café server running at http://localhost:${PORT}`);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500).unref();
  });
}
