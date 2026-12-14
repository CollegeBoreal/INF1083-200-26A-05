import { Dialogs, Http, Utils } from '@nativescript/core';

const origin = {
  latitude: 43.6677,
  longitude: -79.3948,
};

const modeLabels = {
  walk: 'À pied',
  drive: 'En voiture',
  transit: 'Transport en commun',
};

export async function onCompareFromMuseum(args) {
  const button = args.object;
  const destination = button.bindingContext;
  const model = button.page.bindingContext;

  if (model.get('routeLoading')) return;

  model.set('routeLoading', true);
  model.set('routeDestination', destination.name);
  model.set('routeResults', []);
  model.set('routeStatus', 'Calcul des itinéraires…');
  model.set('selectedTabIndex', 1);

  try {
    const response = await Http.request({
      url: 'http://127.0.0.1:3000/api/routes/compare',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      content: JSON.stringify({
        origin,
        destination: {
          latitude: destination.latitude,
          longitude: destination.longitude,
        },
      }),
      timeout: 12000,
    });

    if (response.statusCode !== 200) {
      throw new Error(`HTTP ${response.statusCode}`);
    }

    const { routes } = response.content.toJSON();
    const results = routes.map((route) => {
      const distance = (route.distanceMeters / 1000).toFixed(2).replace('.', ',');
      const minutes = Math.round(route.durationSeconds / 60);

      return {
        title: modeLabels[route.mode],
        canNavigate: route.available,
        navigationUrl: route.available ? buildMapsUrl(destination, route.mode) : '',
        summary: route.available
          ? `${minutes} min · ${distance} km\n${getCostLabel(route)}`
          : 'Itinéraire indisponible',
      };
    });

    model.set('routeResults', results);
    model.set('routeStatus', results.length ? '' : 'Aucun itinéraire trouvé.');
  } catch {
    model.set('routeStatus', 'Calcul indisponible. Réessaie dans un instant.');
  } finally {
    model.set('routeLoading', false);
  }
}


function getCostLabel(route) {
  if (route.mode === 'walk') return 'Coût : 0 $ CA';
  if (route.mode === 'transit') return 'Tarif indisponible';

  const distanceKm = route.distanceMeters / 1000;
  const fuelCost = (distanceKm * 8 / 100) * 1.50;
  const amount = fuelCost.toFixed(2).replace('.', ',');

  return `Carburant estimé : ${amount} $ CA\nHors stationnement et péages`;
}

function buildMapsUrl(destination, mode) {
  const travelModes = {
    walk: 'walking',
    drive: 'driving',
    transit: 'transit',
  };

  const start = encodeURIComponent(`${origin.latitude},${origin.longitude}`);
  const end = encodeURIComponent(`${destination.latitude},${destination.longitude}`);

  return `https://www.google.com/maps/dir/?api=1&origin=${start}&destination=${end}&travelmode=${travelModes[mode]}`;
}

export function onOpenRoute(args) {
  const route = args.object.bindingContext;

  if (route.navigationUrl && !Utils.openUrl(route.navigationUrl)) {
    void Dialogs.alert('Impossible d’ouvrir Google Maps sur ce téléphone.');
  }
}