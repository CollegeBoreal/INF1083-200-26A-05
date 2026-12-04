import {
    Component,
    OnInit,
    NgZone,
    ChangeDetectorRef
} from '@angular/core';

import { ApicallService } from '../shared/apicall.service';

@Component({
    selector: 'Browse',
    standalone: false,
    templateUrl: './browse.component.html'
})
export class BrowseComponent implements OnInit {

    countries: any[] = [];
    selectedRegion: string = '';
    message: string = '';

    constructor(
        private apiService: ApicallService,
        private zone: NgZone,
        private cd: ChangeDetectorRef
    ) {}

    ngOnInit(): void {}

    selectRegion(region: string, title: string) {

        this.selectedRegion = title;
        this.countries = [];
        this.message = 'Loading...';

        if (region === 'north america' ||
            region === 'south america') {
            region = 'americas';
        }

        this.apiService.searchByRegion(region).subscribe({

            next: (data) => {

                this.zone.run(() => {

                    if (title === 'North America' ||
                        title === 'South America') {

                        data = data.filter(c =>
                            c.continents?.includes(title)
                        );
                    }

                    this.countries = [...data];

                    this.message =
                        this.countries.length + ' countries found';

                    this.cd.detectChanges();

                    console.log('Countries displayed:',
                        this.countries.length);
                });
            },

            error: (error) => {
                this.zone.run(() => {
                    this.message = 'Unable to load countries.';
                    this.cd.detectChanges();
                    console.log(error);
                });
            }
        });
    }

    goBack() {
        this.selectedRegion = '';
        this.countries = [];
        this.message = '';
        this.cd.detectChanges();
    }
}