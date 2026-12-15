import { Http } from '@nativescript/core';
import {
  onNexusLoaded as loadFavoritesOnStart,
  onRefreshFavorites,
} from './nexus-favorites';

const apiBase = 'http://127.0.0.1:3000/api';

export { onRefreshFavorites };

export function onNexusLoaded(args) {
  loadFavoritesOnStart(args);

  const model = args.object.bindingContext;
  model.set('placeQuery', '');
  model.set('places', []);
  model.set('searchStatus', '');

  void loadWeather(model);
}

export async function onSearchPlaces(args) {
  const model = args.object.bindingContext;
  if (model.get('searching')) return;

  const query = String(model.get('placeQuery') || '').trim();
  model.set('places', []);

  if (query.length < 2 || query.length > 120) {
    model.set('searchStatus', 'Saisis un lieu ou une adresse de 2 à 120 caractères.');
    return;
  }

  model.set('searching', true);
  model.set('searchStatus', 'Recherche en cours…');

  try {
    const places = await Http.getJSON({
      url: `${apiBase}/places?q=${encodeURIComponent(query)}`,
      method: 'GET',
      timeout: 10000,
    });

    if (!Array.isArray(places)) {
      throw new Error('Réponse de recherche invalide.');
    }

    model.set('places', places);
    model.set('searchStatus', places.length ? '' : 'Aucune destination trouvée.');
  } catch {
    model.set('searchStatus', 'Recherche indisponible. Réessaie dans un instant.');
  } finally {
    model.set('searching', false);
  }
}

async function loadWeather(model) {
  model.set('weatherSummary', 'Chargement de la météo…');

  try {
    const weather = await Http.getJSON({
      url: `${apiBase}/weather`,
      method: 'GET',
      timeout: 8000,
    });

    if (
      !Number.isFinite(weather.temperatureC) ||
      !Number.isFinite(weather.feelsLikeC)
    ) {
      throw new Error('Températures manquantes.');
    }

    const temperature = Math.round(weather.temperatureC);
    const feelsLike = Math.round(weather.feelsLikeC);
    model.set('weatherSummary', `${temperature} °C · Ressenti ${feelsLike} °C`);
  } catch {
    model.set('weatherSummary', 'Météo indisponible pour le moment.');
  }
}

export { onCompareFromMuseum } from './nexus-routes';

export { onOpenRoute } from './nexus-routes';

export { onSaveFavorite } from './nexus-favorites';
