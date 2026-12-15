export async function searchPlaces(request, response) {
  const query = typeof request.query.q === 'string' ? request.query.q.trim() : '';

  if (query.length < 2 || query.length > 120) {
    return response.status(400).json({ error: 'Saisis entre 2 et 120 caractères.' });
  }

  const key = process.env.GEOAPIFY_API_KEY;
  if (!key) {
    return response.status(503).json({ error: 'La recherche est indisponible.' });
  }

  const url = new URL('https://api.geoapify.com/v1/geocode/search');
  url.search = new URLSearchParams({
    text: query,
    format: 'json',
    limit: '5',
    filter: 'countrycode:ca',
    bias: 'proximity:-79.3832,43.6532',
    apiKey: key,
  }).toString();

  try {
    const upstream = await fetch(url, {
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) {
      return response.status(502).json({ error: 'Geoapify ne répond pas correctement.' });
    }

    const { results } = await upstream.json();
    const places = results
      .filter((place) => Number.isFinite(place.lat) && Number.isFinite(place.lon))
      .map((place) => ({
        name: place.name || place.address_line1 || place.formatted,
        address: place.formatted,
        latitude: place.lat,
        longitude: place.lon,
      }));

    return response.json(places);
  } catch {
    return response.status(502).json({ error: 'La recherche de destinations a échoué.' });
  }
}
