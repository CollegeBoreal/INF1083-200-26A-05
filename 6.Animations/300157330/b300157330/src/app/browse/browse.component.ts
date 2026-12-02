import { Component } from '@angular/core';
import { Application, View } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent {
  private animationEnCours = false;

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }

  async animate(cible: View): Promise<void> {
    if (this.animationEnCours) {
      return;
    }

    this.animationEnCours = true;
    const duration = 300;

    try {
      await cible.animate({ opacity: 0.25, duration });
      await cible.animate({ opacity: 1, duration });
      await cible.animate({ translate: { x: 40, y: -30 }, duration });
      await cible.animate({ translate: { x: 0, y: 0 }, duration });
      await cible.animate({ scale: { x: 1.4, y: 1.4 }, duration });
      await cible.animate({ scale: { x: 1, y: 1 }, duration });
      await cible.animate({ rotate: 180, duration });
      await cible.animate({ rotate: 360, duration });
      cible.rotate = 0;
    } catch (error) {
      console.warn('Animation interrompue', error);
    } finally {
      this.animationEnCours = false;
    }
  }
}