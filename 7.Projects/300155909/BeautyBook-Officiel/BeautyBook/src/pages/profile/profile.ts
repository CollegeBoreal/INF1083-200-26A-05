import { Frame, NavigatedData, Page } from '@nativescript/core';
export function navigatingTo(args: NavigatedData) {
  const page = <Page>args.object;
  page.bindingContext = { salon: "L'élégance Beauty", email: 'cliente@example.com',
    description: 'Espace profil de démonstration. La création de compte sera ajoutée dans une prochaine version.' };
}
export function back() { Frame.topmost().goBack(); }
