export default async function handler(req, res) {
  try {
    const endpoint = req.query.endpoint;
    if (!endpoint || typeof endpoint !== 'string' || !endpoint.startsWith('/')) {
      res.status(400).json({ error: 'Missing or invalid endpoint' });
      return;
    }
    if (!process.env.APIFOOTBALL_KEY) {
      res.status(500).json({ error: 'Missing APIFOOTBALL_KEY environment variable' });
      return;
    }
    const url = `https://v3.football.api-sports.io${endpoint}`;
    const upstream = await fetch(url, {
      headers: { 'x-apisports-key': process.env.APIFOOTBALL_KEY }
    });
    const text = await upstream.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(upstream.status).send(text);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Proxy error' });
  }
}
