import type { VercelRequest, VercelResponse } from '@vercel/node';

// Import the bundled Express app
const handler = require('../index.cjs');

export default async function catchAllHandler(req: VercelRequest, res: VercelResponse) {
  // Forward all /api/admin/* requests to the Express app
  return handler(req, res);
}
