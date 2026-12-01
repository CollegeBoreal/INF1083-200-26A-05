import { Component, OnInit } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";
import { Frame } from "@nativescript/core";
import { filter } from "rxjs/operators";
import { ThemeService } from "./services/theme.service";

// Navigation par onglets en bas (Accueil, Menu, Panier, Réservations,
// Profil) — remplace le tiroir latéral (RadSideDrawer) du Labo 6.
// Les routes restent à plat : chaque onglet navigue vers sa route.
@Component({
  standalone: false,
  selector: "ns-app",
  templateUrl: "app.component.html",
  styleUrls: ["app.component.scss"],
})
export class AppComponent implements OnInit {
  private _activatedUrl: string;

  // Écrans où la barre d'onglets est visible.
  private readonly _tabRoutes = [
    "/accueil",
    "/menu",
    "/panier",
    "/reservations",
    "/profil",
  ];

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions,
    public theme: ThemeService,
  ) {}

  ngOnInit(): void {
    // Aucun écran de l'appli n'utilise la barre de navigation : on la
    // cache une fois pour toute la Frame, AVANT que la première page
    // (connexion) soit créée. Sinon, au premier démarrage, la page est
    // mesurée avec la barre visible et l'écran n'est pas plein — le
    // problème disparaissait après une déconnexion, quand la barre
    // était déjà cachée.
    const frame = Frame.topmost();
    if (frame) {
      frame.actionBarVisibility = "never";
    }

    this._activatedUrl = "/accueil";

    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe(
        (event: NavigationEnd) =>
          (this._activatedUrl = event.urlAfterRedirects),
      );
  }

  get showTabs(): boolean {
    return this._tabRoutes.some((route) => this._activatedUrl === route);
  }

  isComponentSelected(url: string): boolean {
    return this._activatedUrl === url;
  }

  onTabTap(navItemRoute: string): void {
    if (this._activatedUrl === navItemRoute) {
      return;
    }
    this.routerExtensions.navigate([navItemRoute], {
      transition: {
        name: "fade",
      },
    });
  }
}
