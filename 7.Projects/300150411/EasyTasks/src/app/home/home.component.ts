import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent {
  constructor(readonly taskStore: TasksService) {}

  get pendingCount(): number {
    return this.taskStore.tasks().filter(task => !task.completed).length;
  }

  get completedCount(): number {
    return this.taskStore.tasks().filter(task => task.completed).length;
  }
}


