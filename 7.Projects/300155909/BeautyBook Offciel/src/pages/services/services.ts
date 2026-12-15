
import { Frame, NavigatedData, Page, Observable } from '@nativescript/core';
import { getServices } from '../../services/api-service';

export async function navigatingTo(args: NavigatedData) {
  const page = args.object as Page;

  const vm = new Observable();
  vm.set('items', []);
  vm.set('message', 'Chargement des prestations…');

  page.bindingContext = vm;

  try {
    const services = await getServices();

    vm.set('items', services);
    vm.set(
      'message',
      services.length ? '' : 'Aucune prestation disponible.'
    );
  } catch (error) {
    console.error('Erreur API:', error);
    vm.set(
      'message',
      'API indisponible. Vérifiez le serveur et la connexion.'
    );
  }
}

export function onBack() {
  Frame.topmost().goBack();
}
