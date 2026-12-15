import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent {

  courses = [
    { day: 'Lundi', name: 'Systèmes informatiques', time: '09:00 - 13:00' },
    { day: 'Mardi', name: "Développement d'applications", time: '13:00 - 17:00' },
    { day: 'Mercredi', name: 'Réseautique', time: '17:00 - 21:00' },
    { day: 'Jeudi', name: 'Administration système', time: '13:00 - 17:00' }
  ]

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}