import { Frame, NavigatedData, Page } from '@nativescript/core';
import { getServices } from '../../services/api-service';
export async function navigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  const vm: any = { items: [], message: 'Chargement des prestations…' };
  page.bindingContext = vm;
  try { vm.items = await getServices(); vm.message = vm.items.length ? '' : 'Aucune prestation disponible.'; }
  catch (e) { vm.message = 'API indisponible. Démarrez le serveur dans le dossier api.'; }
}
export function onBack() { Frame.topmost().goBack(); }
