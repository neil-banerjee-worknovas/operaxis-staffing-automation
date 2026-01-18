import type { VercelRequest, VercelResponse } from '@vercel/node';

// SECURITY: This endpoint is deprecated and should not be used.
// All /api/admin/* requests should go through the catch-all handler
// which includes proper authentication middleware.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Redirect to catch-all handler
  res.status(401).json({
    message: 'Admin authentication required',
    error: 'This endpoint requires authentication. Please ensure you are logged in.'
  });
}
