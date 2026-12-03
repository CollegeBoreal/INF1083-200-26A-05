
import { Component } from "@angular/core";
import { Application } from "@nativescript/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";

@Component({
    selector: "Settings",
    standalone: false,
    templateUrl: "./settings.component.html"
})

export class SettingsComponent {

    onDrawerButtonTap(): void {

        const sideDrawer = Application.getRootView() as RadSideDrawer;

        sideDrawer.showDrawer();
    }
}
