import type { VercelRequest, VercelResponse } from '@vercel/node';

// Import the bundled Express app
const handler = require('../_handler.cjs');

// Disable Vercel's body parser to let Express handle request bodies and file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function catchAllHandler(req: VercelRequest, res: VercelResponse) {
  // Forward all /api/admin/* requests to the Express app
  return handler(req, res);
}
