import type { VercelRequest, VercelResponse } from '@vercel/node';

// Load the bundled CommonJS module
const handler = require('./_lib/bundle.cjs');

export default async function vercelHandler(req: VercelRequest, res: VercelResponse) {
  try {
    // The bundle exports either { default: handler } or handler directly
    const mainHandler = handler.default || handler;
    return mainHandler(req, res);
  } catch (error: any) {
    console.error('[Vercel] Failed to execute bundled handler:', error);
    return res.status(500).json({
      error: 'Failed to initialize application',
      message: error.message,
      stack: error.stack
    });
  }
}
