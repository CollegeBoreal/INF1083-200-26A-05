
import { Component } from "@angular/core";
import { Application, TextField } from "@nativescript/core";
import { RadSideDrawer } from "nativescript-ui-sidedrawer";

@Component({
    selector: "Search",
    standalone: false,
    templateUrl: "./search.component.html"
})

export class SearchComponent {

    searchText = "";
    selectedPlanet: any = null;

    planets = [
        {
            name: "Mercury",
            image: "~/assets/planets/mercury.png",
            type: "Terrestrial planet",
            description: "The smallest planet and the closest to the Sun.",
            diameter: "4,879 km",
            orbit: "88 days"
        },
        {
            name: "Venus",
            image: "~/assets/planets/venus.png",
            type: "Terrestrial planet",
            description: "The hottest planet in our solar system.",
            diameter: "12,104 km",
            orbit: "225 days"
        },
        {
            name: "Earth",
            image: "~/assets/planets/earth.png",
            type: "Terrestrial planet",
            description: "Our home planet and the only known world that supports life.",
            diameter: "12,742 km",
            orbit: "365 days"
        },
        {
            name: "Mars",
            image: "~/assets/planets/mars.png",
            type: "Terrestrial planet",
            description: "Known as the Red Planet because of its iron-rich surface.",
            diameter: "6,779 km",
            orbit: "687 days"
        },
        {
            name: "Jupiter",
            image: "~/assets/planets/jupiter.png",
            type: "Gas giant",
            description: "The largest planet, famous for its Great Red Spot.",
            diameter: "139,820 km",
            orbit: "11.9 years"
        },
        {
            name: "Saturn",
            image: "~/assets/planets/saturn.png",
            type: "Gas giant",
            description: "A gas giant surrounded by spectacular rings of ice and rock.",
            diameter: "116,460 km",
            orbit: "29.4 years"
        },
        {
            name: "Uranus",
            image: "~/assets/planets/uranus.png",
            type: "Ice giant",
            description: "A cold planet that rotates almost completely on its side.",
            diameter: "50,724 km",
            orbit: "84 years"
        },
        {
            name: "Neptune",
            image: "~/assets/planets/neptune.png",
            type: "Ice giant",
            description: "The most distant planet, known for its powerful winds.",
            diameter: "49,244 km",
            orbit: "165 years"
        },
        {
            name: "Pluto",
            image: "~/assets/planets/pluto.png",
            type: "Dwarf planet",
            description: "A small icy dwarf planet located in the Kuiper Belt.",
            diameter: "2,377 km",
            orbit: "248 years"
        }
    ];

    filteredPlanets = this.planets;

    search(event: any): void {

        const input = event.object as TextField;

        this.searchText = input.text || "";

        this.filteredPlanets = this.planets.filter(planet =>
            planet.name.toLowerCase().includes(
                this.searchText.toLowerCase().trim()
            )
        );
    }

    openPlanet(planet: any): void {

        this.selectedPlanet = planet;
    }

    closePlanet(): void {

        this.selectedPlanet = null;
    }

    onDrawerButtonTap(): void {

        const sideDrawer = Application.getRootView() as RadSideDrawer;

        sideDrawer.showDrawer();
    }
}
