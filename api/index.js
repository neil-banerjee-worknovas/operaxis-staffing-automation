import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);

// Load the CommonJS bundle from _lib subdirectory  
const handler = require(join(__dirname, '_lib', 'bundle.cjs'));

// Export as ESM default
export default handler.default || handler;
