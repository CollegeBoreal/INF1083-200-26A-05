
import { Component, OnInit } from "@angular/core";
import { Application } from "@nativescript/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";
import { RouterExtensions } from "@nativescript/angular";

@Component({
    selector: "Home",
    standalone: false,
    templateUrl: "./home.component.html",
    styleUrls: ["./home.component.scss"]
})

export class HomeComponent implements OnInit {

    constructor(private router: RouterExtensions) {}

    ngOnInit(): void {}

    onDrawerButtonTap(): void {

        const sideDrawer = Application.getRootView() as RadSideDrawer;

        sideDrawer.showDrawer();
    }

    launchMission(): void {

        this.router.navigate(["/browse"], {
            transition: {
                name: "fade",
                duration: 400
            }
        });
    }
}
