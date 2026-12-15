import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { TasksService } from '../tasks.service';
import { catchError, finalize, map, of, retry, timeout } from 'rxjs';

interface ExampleTask {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  standalone: true,
  selector: 'Examples',
  templateUrl: './examples.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ExamplesComponent implements OnInit {
  tasks: ExampleTask[] = [];
  errorMessage = '';
  isLoading = false;
  addedTaskIds = new Set<number>();

  constructor(
    private readonly http: HttpClient,
    private readonly tasksService: TasksService,
  ) {}

  ngOnInit(): void {
    this.loadExamples();
  }

  loadExamples(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.http.get<unknown>('https://jsonplaceholder.typicode.com/todos?_limit=10').pipe(
      timeout(10000),
      retry({ count: 2, delay: 1000 }),
      map((data): ExampleTask[] => {
        if (!Array.isArray(data)) throw new Error('Réponse API invalide');
        return data.filter((item): item is ExampleTask =>
          !!item && typeof item.id === 'number' &&
          typeof item.title === 'string' && typeof item.completed === 'boolean',
        );
      }),
      catchError(() => {
        this.errorMessage = 'Les exemples ne sont pas disponibles. Vérifiez Internet et réessayez.';
        return of([] as ExampleTask[]);
      }),
      finalize(() => { this.isLoading = false; }),
    ).subscribe(tasks => { this.tasks = tasks; });
  }

  addToMyTasks(task: ExampleTask): void {
    if (this.addedTaskIds.has(task.id)) return;
    this.tasksService.addTask(task.title);
    this.addedTaskIds = new Set(this.addedTaskIds).add(task.id);
  }
}
