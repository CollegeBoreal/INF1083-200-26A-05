import { Component, OnInit } from "@angular/core";

import { Router } from "@angular/router";

import { DataService } from "../../services/data.service";

import { CartService } from "../../services/cart.service";

import { ThemeService } from "../../services/theme.service";

import { LocationService } from "../../services/location.service";

import { FeedbackService } from "../../services/feedback.service";

import { Dish, Restaurant } from "../../models/models";

@Component({
  selector: "app-home",

  standalone: false,

  templateUrl: "home.component.html",

  styleUrls: ["home.component.scss"],
})
export class HomeComponent implements OnInit {
  loading = true;

  restaurants: Restaurant[] = [];

  popularDishes: Dish[] = [];

  search = "";

  categories = [
    "Toutes",
    "Pizzas",
    "Burgers",
    "Tacos",
    "Sandwichs",
    "Desserts",
    "Boissons",
  ];

  selectedCategory = "Toutes";

  userLatitude: number | null = null;

  userLongitude: number | null = null;

  // Id du plat qui vient d'être ajouté au panier (bouton « ✓ » vert, 1 s).
  justAddedId: number | null = null;

  private addedTimeout: any;

  constructor(
    private data: DataService,

    private cartService: CartService,

    public theme: ThemeService,

    private router: Router,

    private location: LocationService,

    private feedback: FeedbackService,
  ) {}

  ngOnInit(): void {
    this.data.getRestaurants().subscribe((restaurants) => {
      this.restaurants = restaurants;
    });

    this.data.getDishes().subscribe((dishes) => {
      this.popularDishes = dishes.filter((dish) => dish.popular);

      this.loading = false;
    });

    // Demande l'accès GPS à l'ouverture de l'accueil.

    this.location.getCurrentPosition().then((position) => {
      console.log("GPS : position =", JSON.stringify(position));

      if (position) {
        this.userLatitude = position.latitude;

        this.userLongitude = position.longitude;
      }
    });
  }

  get filteredDishes(): Dish[] {
    let list = this.popularDishes;

    if (this.selectedCategory !== "Toutes") {
      list = list.filter((dish) => dish.category === this.selectedCategory);
    }

    if (this.search.trim()) {
      list = list.filter((dish) =>
        dish.name.toLowerCase().includes(this.search.trim().toLowerCase()),
      );
    }

    return list;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  openDish(dish: Dish): void {
    this.router.navigate(["/plat", dish.id]);
  }

  addToCart(dish: Dish): void {
    this.cartService.add(dish);

    // Vibration + bouton « ✓ » vert pendant 1 s : le client voit et
    // sent que le plat est bien ajouté au panier.
    this.feedback.addedToCart();

    this.justAddedId = dish.id;

    clearTimeout(this.addedTimeout);

    this.addedTimeout = setTimeout(() => {
      this.justAddedId = null;
    }, 1000);
  }

  toggleTheme(): void {
    this.theme.toggle();
  }
}
