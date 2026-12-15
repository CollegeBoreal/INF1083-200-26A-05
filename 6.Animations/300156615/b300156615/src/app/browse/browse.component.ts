import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, View } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  constructor() {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  animate(view: any) {
    // La référence de template peut être la vue ou un ElementRef selon la version
    const target: View = (view as any).nativeElement ?? view
    const duration = 300
    target
      .animate({ opacity: 0, duration: duration })
      .then(() => target.animate({ opacity: 1, duration: duration }))
      .then(() => target.animate({ translate: { x: 200, y: 200 }, duration: duration }))
      .then(() => target.animate({ translate: { x: 0, y: 0 }, duration: duration }))
      .then(() => target.animate({ scale: { x: 5, y: 5 }, duration: duration }))
      .then(() => target.animate({ scale: { x: 1, y: 1 }, duration: duration }))
      .then(() => target.animate({ rotate: 180, duration: duration }))
      .then(() => target.animate({ rotate: 0, duration: duration }))
      .then(() => {
        console.log('Animation finished')
      })
      .catch((e) => {
        console.log(e.message)
      })
  }
}
