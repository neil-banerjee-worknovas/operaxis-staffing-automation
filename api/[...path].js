// Wrapper to load bundled Express app for Vercel serverless
console.log('[Vercel] Loading bundled Express app...');

try {
  const handler = require('./_lib/bundle.cjs');
  console.log('[Vercel] Bundle loaded successfully');

  // Export the handler (either handler.default or handler)
  module.exports = handler.default || handler;
} catch (error) {
  console.error('[Vercel] Failed to load bundle:', error);
  module.exports = function (req, res) {
    res.status(500).json({
      error: 'Failed to load Express bundle',
      message: error.message,
      stack: error.stack
    });
  };
}
