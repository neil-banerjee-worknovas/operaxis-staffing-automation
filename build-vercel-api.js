import { build } from 'esbuild';

build({
  entryPoints: ['server/vercel-entry.ts'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  format: 'cjs',  // Changed to CommonJS
  outfile: 'api/_lib/bundle.cjs',  // Output to _lib subdirectory
  external: [
    '@neondatabase/serverless',
    'ws',
    'puppeteer',
    'sharp',
    'pdf2pic',
    'bufferutil',
    'bcrypt',
    'canvas'
  ],
  logLevel: 'info',
  minify: false,
  sourcemap: true,
  banner: {
    js: '// Bundled Express app for Vercel Serverless Functions\n',
  },
}).then(() => {
  console.log('✓ Vercel API bundled successfully');
}).catch((error) => {
  console.error('✗ Bundle failed:', error);
  process.exit(1);
});
