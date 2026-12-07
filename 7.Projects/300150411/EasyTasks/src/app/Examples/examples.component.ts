import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NativeScriptCommonModule } from '@nativescript/angular';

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
  isLoading = true;

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<ExampleTask[]>('https://jsonplaceholder.typicode.com/todos?_limit=10').subscribe({
      next: data => {
        this.tasks = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Connexion impossible. Vérifiez Internet et réessayez plus tard.';
        this.isLoading = false;
      },
    });
  }
}


