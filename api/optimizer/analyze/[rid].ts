import type { VercelRequest, VercelResponse } from '@vercel/node';

// Import the bundled Express app
const handler = require('../../_handler.cjs');

// Disable Vercel's body parser to let Express handle request bodies
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function analyzeHandler(req: VercelRequest, res: VercelResponse) {
  // Forward to Express app
  return handler(req, res);
}
