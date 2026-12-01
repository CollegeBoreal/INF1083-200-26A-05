
import {
    Component,
    OnInit,
    ViewChild,
    ElementRef
} from "@angular/core";

import {
    RadSideDrawer
} from "nativescript-ui-sidedrawer";

import {
    Application
} from "@nativescript/core";

@Component({
    selector: "Home",
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.scss"],
    standalone: false
})
export class HomeComponent implements OnInit {

    @ViewChild("animatedButton")
    animatedButton: ElementRef;

    constructor() {
    }

    ngOnInit(): void {
    }

    animateButton(): void {

        const button = this.animatedButton.nativeElement;

        button.animate({
            opacity: 0.2,
            duration: 500
        }).then(() => {

            return button.animate({
                opacity: 1,
                duration: 500
            });

        });
    }

    onDrawerButtonTap(): void {
        const sideDrawer = <RadSideDrawer>Application.getRootView();

        sideDrawer.showDrawer();
    }
}
