import { Http, Observable } from '@nativescript/core';

async function loadFavorites(model) {
  if (model.get('loading')) return;

  model.set('loading', true);
  model.set('favoritesStatus', 'Chargement des favoris…');

  try {
    const favorites = await Http.getJSON({
      url: 'http://127.0.0.1:3000/api/favorites',
      method: 'GET',
      timeout: 5000,
    });

    model.set('favorites', favorites);
    model.set(
      'favoritesStatus',
      favorites.length ? '' : 'Aucune destination enregistrée.'
    );
  } catch {
    model.set(
      'favoritesStatus',
      'API inaccessible. Vérifie la connexion USB et réessaie.'
    );
  } finally {
    model.set('loading', false);
  }
}

export function onNexusLoaded(args) {
  const page = args.object;
  const model = new Observable();

  model.set('favorites', []);
  page.bindingContext = model;
  void loadFavorites(model);
}

export function onRefreshFavorites(args) {
  void loadFavorites(args.object.bindingContext);
}


export async function onSaveFavorite(args) {
  const button = args.object;
  const place = button.bindingContext;
  const model = button.page.bindingContext;

  if (model.get('savingFavorite')) return;

  model.set('savingFavorite', true);
  model.set('favoriteSaveStatus', 'Enregistrement du favori…');

  try {
    const response = await Http.request({
      url: 'http://127.0.0.1:3000/api/favorites',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      content: JSON.stringify({
        name: place.name,
        address: place.address,
      }),
      timeout: 8000,
    });

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw new Error(`HTTP ${response.statusCode}`);
    }

    model.set('favoriteSaveStatus', `${place.name} est dans tes favoris.`);
    await loadFavorites(model);
  } catch {
    model.set('favoriteSaveStatus', 'Impossible d’enregistrer ce favori. Réessaie.');
  } finally {
    model.set('savingFavorite', false);
  }
}