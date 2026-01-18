import type { VercelRequest, VercelResponse } from '@vercel/node';

// Import the bundled Express app
const handler = require('./index.cjs');

// Disable Vercel's body parser to let Express/multer handle file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function catchAllHandler(req: VercelRequest, res: VercelResponse) {
  // Forward all /api/* requests to the Express app
  // This handles routes like /api/optimizer/*, /api/contact, /api/job-applications, etc.
  return handler(req, res);
}
