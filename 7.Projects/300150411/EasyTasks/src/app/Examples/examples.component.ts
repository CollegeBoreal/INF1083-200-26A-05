import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NativeScriptCommonModule } from '@nativescript/angular';

@Component({
    standalone: true,
    selector: 'Examples',
    templateUrl: './examples.component.html',
    imports: [
        NativeScriptCommonModule
    ],
})
export class ExamplesComponent implements OnInit {

    tasks: any[] = [];
    errorMessage: string = '';

    constructor(private http: HttpClient) {}

    ngOnInit(): void {
        this.http.get<any[]>(
            'https://jsonplaceholder.typicode.com/todos?_limit=10'
        ).subscribe({
            next: (data) => {
                this.tasks = data;
            },
            error: () => {
                this.errorMessage = 'Impossible de charger les tâches.';
            }
        });
    }
}