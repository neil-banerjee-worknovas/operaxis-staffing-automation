// Ultra-lightweight database helper using Neon's HTTP API
// NO external packages - pure fetch() only

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

// Parse Neon connection string to extract HTTP endpoint
// Format: postgresql://user:pass@host/dbname
const dbUrl = new URL(process.env.DATABASE_URL.replace('postgresql://', 'https://'));
const [user, password] = (dbUrl.username && dbUrl.password)
  ? [dbUrl.username, decodeURIComponent(dbUrl.password)]
  : ['', ''];
const host = dbUrl.hostname;
const database = dbUrl.pathname.slice(1); // Remove leading /

// Neon HTTP API endpoint
const HTTP_ENDPOINT = `https://${host}/sql`;

export async function query(sql: string, params: any[] = []) {
  const response = await fetch(HTTP_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`
    },
    body: JSON.stringify({
      query: sql,
      params
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Database query failed: ${response.status} - ${error}`);
  }

  const result = await response.json();
  return result.rows || [];
}
