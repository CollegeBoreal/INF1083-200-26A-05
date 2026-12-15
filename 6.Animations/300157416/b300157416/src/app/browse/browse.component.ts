import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Color, CoreTypes, View } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  enCours = false
  etat = 'Appuyez sur un bouton pour lancer une animation.'

  constructor(
    private zone: NgZone,
    private changeDetector: ChangeDetectorRef,
  ) {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  // Animation impérative de l'exercice
  // #cible est typé HTMLElement par le compilateur Angular : c'est en réalité une View NativeScript
  animate(cible: View | HTMLElement) {
    const view = cible as View
    let duration = 300
    this.debut('Animation originale en cours…')
    view
      .animate({ opacity: 0, duration: duration })
      .then(() => view.animate({ opacity: 1, duration: duration }))
      .then(() => view.animate({ translate: { x: 200, y: 200 }, duration: duration }))
      .then(() => view.animate({ translate: { x: 0, y: 0 }, duration: duration }))
      .then(() => view.animate({ scale: { x: 5, y: 5 }, duration: duration }))
      .then(() => view.animate({ scale: { x: 1, y: 1 }, duration: duration }))
      .then(() => view.animate({ rotate: 180, duration: duration }))
      .then(() => view.animate({ rotate: 0, duration: duration }))
      .then(() => {
        console.log('Animation finished')
        this.fin('Animation originale terminée ✔')
      })
      .catch((e) => {
        console.log(e.message)
        this.fin('Erreur : ' + e.message)
      })
  }

  // Animation impérative améliorée :
  // courbes d'accélération, animations en parallèle, rebond, couleur et rotation complète
  async animateAmelioree(cible: View | HTMLElement) {
    const view = cible as View
    const boite = view.parent as View
    this.debut('Animation améliorée en cours…')
    try {
      // 1. Le logo fait le tour de la boîte (coins) avec une courbe douce
      const coins = [
        { x: 200, y: 0 },
        { x: 200, y: 200 },
        { x: 0, y: 200 },
        { x: 0, y: 0 },
      ]
      for (const coin of coins) {
        await view.animate({ translate: coin, duration: 350, curve: CoreTypes.AnimationCurve.easeInOut })
      }

      // 2. Animations en parallèle : grossit + tourne + la boîte change de couleur
      await Promise.all([
        view.animate({ scale: { x: 2, y: 2 }, rotate: 360, translate: { x: 100, y: 100 }, duration: 800, curve: CoreTypes.AnimationCurve.easeOut }),
        boite.animate({ backgroundColor: new Color('#16a34a'), duration: 800 }),
      ])

      // 3. Retour avec un effet de rebond (spring)
      await Promise.all([
        view.animate({ scale: { x: 1, y: 1 }, rotate: 0, translate: { x: 0, y: 0 }, duration: 900, curve: CoreTypes.AnimationCurve.spring }),
        boite.animate({ backgroundColor: new Color('#3a53ff'), duration: 900 }),
      ])

      // 4. Clignotement final (3 fois)
      for (let i = 0; i < 3; i++) {
        await view.animate({ opacity: 0.2, duration: 150 })
        await view.animate({ opacity: 1, duration: 150 })
      }

      console.log('Animation améliorée terminée')
      this.fin('Animation améliorée terminée ✔')
    } catch (e) {
      console.log(e.message)
      this.fin('Erreur : ' + e.message)
    }
  }

  private debut(message: string) {
    console.log(message)
    this.maj(true, message)
  }

  private fin(message: string) {
    this.maj(false, message)
  }

  private maj(enCours: boolean, etat: string) {
    this.zone.run(() => {
      this.enCours = enCours
      this.etat = etat
      this.changeDetector.detectChanges()
    })
  }
}
