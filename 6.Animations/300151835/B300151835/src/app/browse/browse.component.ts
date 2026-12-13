import { Component, signal } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application, View } from '@nativescript/core';

@Component({
    standalone: false,
    selector: 'Browse',
    templateUrl: './browse.component.html'
})
export class BrowseComponent {
    message = signal('');
    running = false;

    onDrawerButtonTap(): void {
        const drawer = Application.getRootView() as RadSideDrawer;
        drawer.showDrawer();
    }

    async animate(view: View): Promise<void> {
        if (this.running) return;
        this.running = true;
        this.message.set('Animation en cours...');
        const duration = 300;

        try {
            await view.animate({ opacity: 0, duration });
            await view.animate({ opacity: 1, duration });
            await view.animate({ translate: { x: 65, y: 35 }, duration });
            await view.animate({ translate: { x: 0, y: 0 }, duration });
            await view.animate({ scale: { x: 1.5, y: 1.5 }, duration });
            await view.animate({ scale: { x: 1, y: 1 }, duration });
            await view.animate({ rotate: 180, duration });
            await view.animate({ rotate: 0, duration });

            this.message.set('Animation terminee !');
            console.log('Animation finished');
        } catch (e) {
            this.message.set('Animation interrompue');
            console.log(e);
        } finally {
            this.running = false;
        }
    }
}

