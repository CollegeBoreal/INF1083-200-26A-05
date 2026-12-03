
import { Component } from "@angular/core";
import { Application } from "@nativescript/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";

@Component({
    selector: "Featured",
    standalone: false,
    templateUrl: "./featured.component.html"
})

export class FeaturedComponent {

    planets = [

        {
            name: "Mercury",
            icon: "⚪",
            type: "TERRESTRIAL PLANET",
            description: "The smallest planet and the closest to the Sun.",
            diameter: "4,879 km",
            orbit: "88 days"
        },

        {
            name: "Venus",
            icon: "🟡",
            type: "TERRESTRIAL PLANET",
            description: "The hottest planet in our solar system, with a thick atmosphere.",
            diameter: "12,104 km",
            orbit: "225 days"
        },

        {
            name: "Earth",
            icon: "🌍",
            type: "TERRESTRIAL PLANET",
            description: "Our home planet and the only known world that supports life.",
            diameter: "12,742 km",
            orbit: "365 days"
        },

        {
            name: "Mars",
            icon: "🔴",
            type: "TERRESTRIAL PLANET",
            description: "Known as the Red Planet because of its iron-rich surface.",
            diameter: "6,779 km",
            orbit: "687 days"
        },

        {
            name: "Jupiter",
            icon: "🟠",
            type: "GAS GIANT",
            description: "The largest planet, famous for its Great Red Spot.",
            diameter: "139,820 km",
            orbit: "11.9 years"
        },

        {
            name: "Saturn",
            icon: "🪐",
            type: "GAS GIANT",
            description: "A gas giant surrounded by spectacular rings of ice and rock.",
            diameter: "116,460 km",
            orbit: "29.4 years"
        },

        {
            name: "Uranus",
            icon: "🔵",
            type: "ICE GIANT",
            description: "A cold planet that rotates almost completely on its side.",
            diameter: "50,724 km",
            orbit: "84 years"
        },

        {
    name: "Neptune",
    icon: "🌐",
    image: "~/assets/planets/neptune.png",
    type: "ICE GIANT",
    description: "The most distant planet, known for its powerful winds.",
    diameter: "49,244 km",
    orbit: "165 years"
},
{
    name: "Pluto",
    icon: "🌑",
    image: "~/assets/planets/pluto.png",
    type: "DWARF PLANET",
    description: "A small icy dwarf planet located in the Kuiper Belt, famous for its heart-shaped region.",
    diameter: "2,377 km",
    orbit: "248 years"
}
];
  

    onDrawerButtonTap(): void {

        const sideDrawer = Application.getRootView() as RadSideDrawer;

        sideDrawer.showDrawer();
    }
}
