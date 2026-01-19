import { build } from 'esbuild';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

build({
  entryPoints: [join(__dirname, 'api/index.js')],
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'esm',
  outfile: 'api/index.bundle.js',
  external: ['@neondatabase/serverless', 'ws', 'puppeteer', 'sharp'],
  banner: {
    js: 'import { createRequire } from "module"; const require = createRequire(import.meta.url);'
  },
  logLevel: 'info',
}).then(() => {
  console.log('✓ API bundled successfully');
}).catch((error) => {
  console.error('✗ Bundle failed:', error);
  process.exit(1);
});
