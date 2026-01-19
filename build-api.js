import { build } from 'esbuild';

build({
  entryPoints: ['api/index.source.js'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'cjs',
  outfile: 'api/index.cjs',
  external: ['@neondatabase/serverless', 'ws', 'puppeteer', 'sharp'],
  logLevel: 'info',
}).then(() => {
  console.log('✓ API bundled successfully');
}).catch((error) => {
  console.error('✗ Bundle failed:', error);
  process.exit(1);
});
