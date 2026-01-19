import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.status(200).json({
    message: "Simple TypeScript function works!",
    method: req.method,
    path: req.url
  });
}
