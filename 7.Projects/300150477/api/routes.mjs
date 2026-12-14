const modes = ['walk', 'drive', 'transit'];

function isValidPoint(point) {
  return Number.isFinite(point?.latitude)
    && Math.abs(point.latitude) <= 90
    && Number.isFinite(point.longitude)
    && Math.abs(point.longitude) <= 180;
}

async function getRoute(mode, waypoints, key) {
  const url = new URL('https://api.geoapify.com/v1/routing');
  url.search = new URLSearchParams({
    waypoints,
    mode,
    format: 'geojson',
    apiKey: key,
  }).toString();

  try {
    const upstream = await fetch(url, {
      signal: AbortSignal.timeout(8000),
    });

    if (!upstream.ok) return { mode, available: false };

    const data = await upstream.json();
    const route = data.features?.[0]?.properties;

    if (!Number.isFinite(route?.distance) || !Number.isFinite(route?.time)) {
      return { mode, available: false };
    }

    return {
      mode,
      available: true,
      distanceMeters: route.distance,
      durationSeconds: route.time,
    };
  } catch {
    return { mode, available: false };
  }
}

export async function compareRoutes(request, response) {
  const { origin, destination } = request.body ?? {};

  if (!isValidPoint(origin) || !isValidPoint(destination)) {
    return response.status(400).json({ error: 'Coordonnées de départ ou de destination invalides.' });
  }

  const key = process.env.GEOAPIFY_API_KEY;
  if (!key) {
    return response.status(503).json({ error: 'Le service de calcul est indisponible.' });
  }

  const waypoints = `${origin.latitude},${origin.longitude}|${destination.latitude},${destination.longitude}`;
  const routes = await Promise.all(modes.map((mode) => getRoute(mode, waypoints, key)));

  return response.json({ routes });
}
