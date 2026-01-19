import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// Load the CommonJS bundle
const handler = require('./index.cjs');

// Export as ESM default
export default handler.default || handler;
