import { Component, signal } from '@angular/core';
import { ApicallService } from '../shared/apicall.service';
import { Country } from '../shared/country';

@Component({
    standalone: false,
    selector: 'Search',
    templateUrl: './search.component.html'
})
export class SearchComponent {

    name = '';
    countries = signal<Country[]>([]);
    message = signal('');

    constructor(private apiService: ApicallService) {}

    searchCapital() {
        this.countries.set([]);

        if (!this.name.trim()) {
            this.message.set('Enter a capital');
            return;
        }

        this.message.set('Searching...');

        this.apiService.searchCountryByName(this.name)
            .subscribe({
                next: data => {
                    console.log(JSON.stringify(data));
                    this.countries.set(data);
                    this.message.set(data.length ? '' : 'No results');
                },
                error: () => {
                    this.message.set('Capital not found or API unavailable!');
                }
            });
    }
}
