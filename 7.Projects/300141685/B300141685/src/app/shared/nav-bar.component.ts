import { Component, Input, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular'

/** Barre d'onglets du bas, partagée par les 4 pages principales. */
@Component({
  selector: 'app-nav',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <GridLayout columns="*, *, *, *" class="nav-bar">
      @for (o of onglets; track o.route; let i = $index) {
        <StackLayout [col]="i" class="nav-item" [class.nav-actif]="o.route === actif" (tap)="aller(o.route)">
          <Label [text]="o.icone" class="nav-icone"></Label>
          <Label [text]="o.titre" class="nav-titre"></Label>
        </StackLayout>
      }
    </GridLayout>
  `,
})
export class NavBarComponent {
  @Input() actif = 'accueil'

  onglets = [
    { route: 'accueil', titre: 'Accueil', icone: '🏠' },
    { route: 'pays', titre: 'Pays', icone: '🌍' },
    { route: 'favoris', titre: 'Favoris', icone: '❤️' },
    { route: 'apropos', titre: 'À propos', icone: 'ℹ️' },
  ]

  constructor(private router: RouterExtensions) {}

  aller(route: string) {
    if (route === this.actif) return
    this.router.navigate(['/' + route], { clearHistory: true, animated: false })
  }
}
