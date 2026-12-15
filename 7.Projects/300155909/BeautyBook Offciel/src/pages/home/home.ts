import { Frame, NavigatedData, Page } from '@nativescript/core';
export function navigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  page.bindingContext = { salonName: "L'élégance Beauty", tagline: 'Votre beauté, notre élégance' };
}
export function onServices() { Frame.topmost().navigate('pages/services/services'); }
export function onBooking() { Frame.topmost().navigate('pages/booking/booking'); }
export function onProfile() { Frame.topmost().navigate('pages/profile/profile'); }
