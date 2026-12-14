const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');

forecastUrl.search = new URLSearchParams({
  latitude: '43.6532',
  longitude: '-79.3832',
  current: 'temperature_2m,apparent_temperature,weather_code',
  timezone: 'America/Toronto',
}).toString();

export async function getTorontoWeather(request, response) {
  try {
    const upstream = await fetch(forecastUrl, {
      signal: AbortSignal.timeout(5000),
    });

    if (!upstream.ok) {
      return response.status(502).json({ error: 'Service météo indisponible.' });
    }

    const { current, timezone } = await upstream.json();

    if (!current || !Number.isFinite(current.temperature_2m)) {
      return response.status(502).json({ error: 'Données météo indisponibles.' });
    }

    return response.json({
      city: 'Toronto',
      temperatureC: current.temperature_2m,
      feelsLikeC: current.apparent_temperature,
      weatherCode: current.weather_code,
      time: current.time,
      timezone,
      source: 'Open-Meteo',
    });
  } catch {
    return response.status(502).json({ error: 'Impossible de joindre le service météo.' });
  }
}
