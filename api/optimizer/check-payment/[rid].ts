import type { VercelRequest, VercelResponse } from '@vercel/node';
const handler = require('../../_handler.cjs');
export const config = { api: { bodyParser: false } };
export default async function(req: VercelRequest, res: VercelResponse) {
  return handler(req, res);
}
