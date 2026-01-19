// Wrapper to load CommonJS bundle for Vercel serverless
console.log('Loading bundled Express app...');

try {
  const handler = require('./_lib/bundle.cjs');
  console.log('Bundle loaded successfully, handler type:', typeof handler);

  module.exports = handler.default || handler;
} catch (error) {
  console.error('Failed to load bundle:', error);
  module.exports = function (req, res) {
    res.status(500).json({
      error: 'Failed to load Express bundle',
      message: error.message,
      stack: error.stack
    });
  };
}
