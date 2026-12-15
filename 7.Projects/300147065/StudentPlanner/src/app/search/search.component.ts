import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Http } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {

  resources: any[] = []
  loading = true

  ngOnInit(): void {
    this.loadResources()
  }

  loadResources(): void {
    Http.getJSON<any[]>('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((data) => {
        this.resources = data
        this.loading = false
      })
      .catch((error) => {
        console.log('API Error:', error)
        this.loading = false
      })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}