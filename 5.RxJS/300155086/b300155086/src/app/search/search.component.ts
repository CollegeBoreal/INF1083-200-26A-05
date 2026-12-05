import { Component, OnInit } from '@angular/core';
import { ApicallService } from '../shared/apicall.service';
import { Country } from '../shared/country';

@Component({
    selector: 'Search',
    standalone: false,
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

    name: string = '';
    countries: Country[] = [];
    message: string = '';

    constructor(private apiService: ApicallService) {}

    ngOnInit(): void {}

    searchCapital() {

        this.message = '';
        this.countries = [];

        if (this.name.trim() === '') {
            this.message = 'Please enter a capital city.';
            return;
        }

        this.apiService
            .searchCountryByName(this.name.trim())
            .subscribe({
                next: (data: Country[]) => {
                    console.log(data);
                    this.countries = data;
                },
                error: () => {
                    this.message = 'No country found.';
                }
            });
    }
}