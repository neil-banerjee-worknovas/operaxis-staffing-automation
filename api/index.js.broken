// MINIMAL TEST - No bundle loading
module.exports = function (req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Return test response for all routes
  res.status(200).json({
    status: 'ok - minimal handler',
    timestamp: Date.now(),
    url: req.url,
    method: req.method,
    environment: process.env.NODE_ENV || 'production',
    hasDatabase: !!process.env.DATABASE_URL,
    hasOpenAI: !!process.env.OPENAI_API_KEY,
    hasStripe: !!process.env.STRIPE_SECRET_KEY,
    hasAdminPassword: !!process.env.ADMIN_PASSWORD
  });
};
