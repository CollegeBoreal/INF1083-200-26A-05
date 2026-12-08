import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Color, CoreTypes, View } from '@nativescript/core'

// Petite pause entre deux étapes
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
  styleUrls: ['./browse.component.scss'],
})
export class BrowseComponent implements OnInit {
  etat = 'Touchez ANIMATE pour démarrer l\'essai routier'
  enCours = false

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  // Animation principale : feu tricolore puis essai routier
  // Les paramètres arrivent du template (#voiture, #rouge...) : Angular ne connaît
  // pas leur type NativeScript, on les reçoit donc en "any" et on les traite comme des View.
  async animate(voiture: any, rouge: any, orange: any, vert: any, soleil: any) {
    if (this.enCours) {
      return // évite de lancer deux animations en même temps
    }
    this.enCours = true
    const allumer = (v: View, couleur: string) =>
      v.animate({ backgroundColor: new Color(couleur), duration: 250 })

    try {
      // Le soleil fait un tour complet pendant toute la scène (sans attendre)
      soleil.animate({ rotate: 360, duration: 6000, curve: CoreTypes.AnimationCurve.linear })

      // 1. Le feu tricolore
      this.afficher('🔴 Feu rouge... on attend')
      await allumer(rouge, 'red')
      await pause(900)
      this.afficher('🟠 Feu orange... on se prépare')
      await Promise.all([allumer(rouge, '#4a0000'), allumer(orange, 'orange')])
      await pause(700)
      this.afficher('🟢 Feu vert... c\'est parti !')
      await Promise.all([allumer(orange, '#4a3000'), allumer(vert, '#00e000')])

      // 2. Le moteur vibre (petits allers-retours rapides)
      for (let i = 0; i < 4; i++) {
        await voiture.animate({ translate: { x: -4, y: 0 }, duration: 50 })
        await voiture.animate({ translate: { x: 4, y: 0 }, duration: 50 })
      }

      // 3. La voiture accélère jusqu'au milieu de la route
      await voiture.animate({
        translate: { x: -120, y: 0 },
        duration: 900,
        curve: CoreTypes.AnimationCurve.easeIn,
      })

      // 4. Un dos d'âne : la voiture saute et se penche
      this.afficher('💥 Dos d\'âne !')
      await voiture.animate({ translate: { x: -160, y: -40 }, rotate: -15, duration: 250 })
      await voiture.animate({ translate: { x: -200, y: 0 }, rotate: 0, duration: 250 })

      // 5. Elle freine et s'arrête à gauche
      await voiture.animate({
        translate: { x: -250, y: 0 },
        duration: 600,
        curve: CoreTypes.AnimationCurve.easeOut,
      })

      // 6. Elle disparaît puis revient à sa place de départ
      await voiture.animate({ opacity: 0, duration: 300 })
      await voiture.animate({ translate: { x: 0, y: 0 }, duration: 0 })
      await allumer(vert, '#003a00')
      await voiture.animate({ opacity: 1, scale: { x: 1.5, y: 1.5 }, duration: 400 })
      await voiture.animate({ scale: { x: 1, y: 1 }, duration: 300 })

      soleil.rotate = 0
      console.log('Animation finished')
      this.afficher('✅ Essai routier terminé !')
    } catch (e) {
      console.log(e.message)
    } finally {
      this.enCours = false
    }
  }

  // Deuxième animation : la voiture klaxonne en tremblant
  async klaxonner(voiture: any) {
    if (this.enCours) {
      return
    }
    this.enCours = true
    this.afficher('📢 Bip bip !')
    try {
      await voiture.animate({ scale: { x: 1.3, y: 1.3 }, duration: 150 })
      for (let i = 0; i < 3; i++) {
        await voiture.animate({ rotate: 12, duration: 70 })
        await voiture.animate({ rotate: -12, duration: 70 })
      }
      await voiture.animate({ rotate: 0, scale: { x: 1, y: 1 }, duration: 150 })
      console.log('Klaxon terminé')
    } catch (e) {
      console.log(e.message)
    } finally {
      this.enCours = false
    }
  }

  // Met à jour le message dans la zone Angular pour que l'écran se rafraîchisse
  private afficher(texte: string) {
    this.zone.run(() => {
      this.etat = texte
      this.cdr.detectChanges()
    })
  }
}
