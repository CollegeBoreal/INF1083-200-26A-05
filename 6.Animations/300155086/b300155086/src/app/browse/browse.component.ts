
import { Component, ChangeDetectorRef } from "@angular/core";
import { Application, View, CoreTypes } from "@nativescript/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";

@Component({
    selector: "Browse",
    standalone: false,
    templateUrl: "./browse.component.html",
    styleUrls: ["./browse.component.scss"]
})

export class BrowseComponent {

    status = "Ready for launch";
    countdown = "";
    altitude = 0;
    stage = 1;

    buttonText = "Launch Rocket";
    animationEnCours = false;

    constructor(private cdr: ChangeDetectorRef) {}

    actualiser(): void {
        this.cdr.detectChanges();
    }

    onDrawerButtonTap(): void {
        const sideDrawer = Application.getRootView() as RadSideDrawer;
        sideDrawer.showDrawer();
    }

    attendre(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async animate(view: View, flame: View) {

        if (this.animationEnCours) {
            return;
        }

        this.animationEnCours = true;
        this.altitude = 0;
        this.stage = 1;
        this.buttonText = "Mission in progress...";
        this.status = "Preparing for launch...";

        // Reinitialisation

        view.translateX = 0;
        view.translateY = 0;
        view.opacity = 1;
        view.scaleX = 1;
        view.scaleY = 1;
        view.rotate = 0;

        flame.opacity = 0;
        flame.scaleX = 1;
        flame.scaleY = 1;

        try {

            // 1. Compte a rebours

            for (let i = 3; i > 0; i--) {

                this.countdown = i.toString();
                this.actualiser();

                await this.attendre(1000);
            }

            this.countdown = "GO!";
            this.status = "Engine ignition!";
            this.stage = 2;

            this.actualiser();

            await this.attendre(500);

            this.countdown = "";
            this.actualiser();

            // 2. Allumage puissant

            await flame.animate({
                opacity: 1,
                scale: { x: 1.2, y: 1.5 },
                duration: 300
            });

            // 3. Vibrations et pulsations

            for (let i = 0; i < 6; i++) {

                await Promise.all([

                    view.animate({
                        translate: { x: -4, y: 0 },
                        duration: 80
                    }),

                    flame.animate({
                        scale: { x: 1.3, y: 1.8 },
                        duration: 80
                    })

                ]);

                await Promise.all([

                    view.animate({
                        translate: { x: 4, y: 0 },
                        duration: 80
                    }),

                    flame.animate({
                        scale: { x: 1, y: 1.2 },
                        duration: 80
                    })

                ]);
            }

            // 4. Decollage

            this.status = "Lift off!";
            this.actualiser();

            await Promise.all([

                flame.animate({
                    scale: { x: 1.4, y: 1.8 },
                    duration: 500
                }),

                view.animate({
                    translate: { x: 0, y: -30 },
                    duration: 800,
                    curve: CoreTypes.AnimationCurve.easeIn
                })

            ]);

            this.altitude = 5;
            this.actualiser();

            await view.animate({
                translate: { x: 0, y: -100 },
                duration: 600,
                curve: CoreTypes.AnimationCurve.easeIn
            });

            this.altitude = 25;
            this.actualiser();

            await view.animate({
                translate: { x: 10, y: -180 },
                duration: 500,
                curve: CoreTypes.AnimationCurve.easeIn
            });

            this.altitude = 50;
            this.status = "Entering space...";
            this.stage = 3;
            this.actualiser();

            // 5. Exploration

            await view.animate({
                translate: { x: 30, y: -230 },
                scale: { x: 0.6, y: 0.6 },
                rotate: 15,
                duration: 700
            });

            this.altitude = 75;
            this.actualiser();

            // 6. Disparition dans l'espace

            await view.animate({
                translate: { x: 50, y: -400 },
                scale: { x: 0.2, y: 0.2 },
                opacity: 0,
                duration: 900
            });

            this.altitude = 100;
this.status = "Mission completed!";
this.buttonText = "Launch Again";
this.countdown = "✧ IN SPACE ✧";

this.actualiser();

            console.log("Animation finished");

        } catch (error) {

            this.status = "Animation interrupted";
            this.buttonText = "Try Again";

            console.log(error);

        } finally {
    flame.opacity = 0;
    this.animationEnCours = false;
    this.actualiser();
}
    }
}
