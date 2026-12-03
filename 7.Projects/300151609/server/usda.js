// Server-side proxy: the USDA key must never be sent to the browser.
export function createUsdaHandler({ apiKey, fetcher = fetch }) {
  return async function usdaHandler(req, res, next) {
    const url = new URL(req.url, 'http://localhost')
    if (url.pathname !== '/api/usda/search') return next()
    const send = (status, payload) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(payload))
    }
    if (req.method !== 'GET') return send(405, { error: 'METHOD_NOT_ALLOWED' })
    const query = (url.searchParams.get('q') || '').trim()
    if (query.length < 2 || query.length > 100) return send(400, { error: 'INVALID_QUERY' })
    if (!apiKey) return send(503, { error: 'MISSING_KEY' })

    const upstream = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
    upstream.search = new URLSearchParams({ api_key: apiKey, query, pageSize: '25' }).toString()
    try {
      const response = await fetcher(upstream, { signal: AbortSignal.timeout(12000) })
      if (!response.ok) return send(response.status === 429 ? 429 : 502, { error: response.status === 429 ? 'RATE_LIMIT' : 'UPSTREAM_ERROR' })
      const data = await response.json()
      if (!Array.isArray(data.foods)) return send(502, { error: 'UPSTREAM_ERROR' })
      // Only return the fields used by the app, never credentials or upstream URLs.
      return send(200, { foods: data.foods.map(({ fdcId, description, brandOwner, brandName, foodNutrients }) => ({ fdcId, description, brandOwner, brandName, foodNutrients })) })
    } catch {
      return send(502, { error: 'UPSTREAM_ERROR' })
    }
  }
}
