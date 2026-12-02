import { Component } from "@angular/core";

import { ReservationService } from "../../services/reservation.service";

import { CartService } from "../../services/cart.service";

import { ThemeService } from "../../services/theme.service";

import { Reservation } from "../../models/models";

@Component({
  selector: "app-reservations",

  standalone: false,

  templateUrl: "reservations.component.html",

  styleUrls: ["reservations.component.scss"],
})
export class ReservationsComponent {
  name = "";

  phone = "";

  // Date et heure de la commande : aujourd'hui / maintenant par défaut.
  date = new Date().toLocaleDateString("fr-FR");

  time = new Date().toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  error = "";

  confirmMessage = "";

  constructor(
    public reservations: ReservationService,
    public theme: ThemeService,
    public cart: CartService,
  ) {}

  // Vrai quand on arrive du panier avec des plats dedans.
  get hasOrder(): boolean {
    return this.cart.items.length > 0;
  }

  confirm(): void {
    this.error = "";

    this.confirmMessage = "";

    // On ne commande pas avec un panier vide.
    if (!this.hasOrder) {
      this.error =
        "Votre panier est vide. Ajoutez des plats avant de commander.";

      return;
    }

    if (
      !this.name.trim() ||
      !this.phone.trim() ||
      !this.date.trim() ||
      !this.time.trim()
    ) {
      this.error = "Veuillez remplir tous les champs.";

      return;
    }

    // On attache les plats + le total à la commande, puis on vide le panier.
    const items = this.cart.items;

    const total = items.reduce(
      (sum, item) => sum + item.dish.price * item.quantity,
      0,
    );

    this.reservations.addReservation(
      this.name,
      this.phone,
      this.date,
      this.time,
      { items, total },
    );

    this.cart.clearCart();

    this.confirmMessage =
      "Commande confirmée ! Merci, à bientôt chez Wonder Food's. 🎉";

    this.name = "";

    this.phone = "";

    this.date = new Date().toLocaleDateString("fr-FR");

    this.time = new Date().toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  cancel(reservation: Reservation): void {
    this.reservations.cancelReservation(reservation.id);
    this.confirmMessage = "";
    this.error = "";
  }
}
