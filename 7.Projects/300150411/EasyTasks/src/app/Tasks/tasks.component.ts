import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
} from '@nativescript/angular';
import { TasksService } from '../tasks.service';

@Component({
  standalone: true,
  selector: 'Tasks',
  templateUrl: './tasks.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TasksComponent {
  newTask = '';

  constructor(readonly taskStore: TasksService) {}

  addTask(): void {
    if (!this.newTask.trim()) return;
    this.taskStore.addTask(this.newTask);
    this.newTask = '';
  }
}


