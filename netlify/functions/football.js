exports.handler = async function(event) {
  try {
    const params = event.queryStringParameters || {};
    const endpoint = params.endpoint;
    if (!endpoint || typeof endpoint !== 'string' || !endpoint.startsWith('/')) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ error: 'Missing or invalid endpoint' })
      };
    }
    if (!process.env.APIFOOTBALL_KEY) {
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ error: 'Missing APIFOOTBALL_KEY environment variable' })
      };
    }

    const upstream = await fetch(`https://v3.football.api-sports.io${endpoint}`, {
      headers: { 'x-apisports-key': process.env.APIFOOTBALL_KEY }
    });
    const text = await upstream.text();
    return {
      statusCode: upstream.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
      },
      body: text
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ error: error.message || 'Proxy error' })
    };
  }
};
