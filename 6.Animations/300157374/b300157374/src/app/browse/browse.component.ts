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
  animating = false

  async animate(target: unknown): Promise<void> {
    if (!(target instanceof View) || this.animating) return

    this.animating = true
    const duration = 300
    try {
      await target.animate({ opacity: 0, duration })
      await target.animate({ opacity: 1, duration })
      await target.animate({ translate: { x: 200, y: 200 }, duration })
      await target.animate({ translate: { x: 0, y: 0 }, duration })
      await target.animate({ scale: { x: 5, y: 5 }, duration })
      await target.animate({ scale: { x: 1, y: 1 }, duration })
      await target.animate({ rotate: 180, duration })
      await target.animate({ rotate: 0, duration })
      console.log('Animation finished')
    } catch (error) {
      console.error(error)
    } finally {
      target.opacity = 1
      target.translateX = target.translateY = target.rotate = 0
      target.scaleX = target.scaleY = 1
      this.animating = false
    }
  }
}
