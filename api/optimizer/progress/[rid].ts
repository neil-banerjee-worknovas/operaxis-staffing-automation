import type { VercelRequest, VercelResponse } from '@vercel/node';
const handler = require('../../index.cjs');
export const config = { api: { bodyParser: false } };
export default async function(req: VercelRequest, res: VercelResponse) {
  return handler(req, res);
}
