import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent {

  newTask = ''

  tasks: string[] = [
    'Réviser le cours Angular',
    'Terminer le projet Student Planner',
    'Préparer le prochain TP'
  ]

  addTask(): void {
    if (this.newTask.trim()) {
      this.tasks.push(this.newTask.trim())
      this.tasks = [...this.tasks]
      this.newTask = ''
    }
  }

  removeTask(task: string): void {
    this.tasks = this.tasks.filter((item) => item !== task)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}