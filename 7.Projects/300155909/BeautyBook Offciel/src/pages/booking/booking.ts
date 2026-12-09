import { Frame, NavigatedData, Page, alert } from '@nativescript/core';
import { createBooking, getServices } from '../../services/api-service';
let currentVm: any;
export async function navigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  currentVm = { services: [], customerName: '', serviceId: '1', date: '', time: '', notes: '' };
  page.bindingContext = currentVm;
  try { currentVm.services = await getServices(); } catch (e) { /* API availability is checked on submit */ }
}
export async function submit() {
  const vm = currentVm;
  if (!vm.customerName?.trim() || !vm.date?.trim() || !vm.time?.trim()) {
    await alert('Veuillez saisir votre nom, la date et l’heure.'); return;
  }
  try {
    await createBooking({ customerName: vm.customerName, serviceId: Number(vm.serviceId), date: vm.date, time: vm.time, notes: vm.notes });
    await alert('Votre demande de réservation a été envoyée !');
    Frame.topmost().navigate('pages/home/home');
  } catch (e) { await alert('Impossible de contacter l’API. Vérifiez que le serveur est démarré.'); }
}
export function back() { Frame.topmost().goBack(); }
