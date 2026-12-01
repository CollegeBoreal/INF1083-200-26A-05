import { Component } from '@angular/core';
import {
    NativeScriptCommonModule,
    NativeScriptFormsModule
} from '@nativescript/angular';

@Component({
    standalone: true,
    selector: 'Tasks',
    templateUrl: './tasks.component.html',
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule
    ],
})
export class TasksComponent {

    tasks: string[] = [];

    newTask: string = '';

    addTask(): void {
        if (this.newTask.trim() !== '') {
            this.tasks.push(this.newTask.trim());
            this.newTask = '';
        }
    }

    removeTask(index: number): void {
        this.tasks.splice(index, 1);
    }
}