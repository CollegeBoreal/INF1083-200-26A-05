import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { Subject, Observable, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, startWith, catchError } from 'rxjs/operators';
import { CountrySearchService, Pays } from './services/country-search.service';

@Component({
  selector: 'ns-app',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <Page>
      <ActionBar title="5.RxJS - Recherche Pays (300155524)"></ActionBar>
      <StackLayout padding="16">
        <Label text="Recherche réactive RxJS (debounceTime + switchMap)" fontWeight="bold" fontSize="16" marginBottom="8"></Label>
        <TextField
          hint="Ex: Canada, France, Japan..."
          (textChange)="onTextChange($event)"
          marginBottom="12"
        ></TextField>

        <ListView [items]="pays$ | async" height="420">
          <ng-template let-pays="item">
            <StackLayout padding="8" borderBottomWidth="1" borderColor="#e0e0e0">
              <Label [text]="(pays?.nom ?? '') + ' (' + (pays?.region ?? '') + ')'" fontWeight="bold"></Label>
              <Label [text]="'Capitale : ' + (pays?.capitale ?? '') + ' | Pop. : ' + (pays?.population ?? '')"></Label>
            </StackLayout>
          </ng-template>
        </ListView>
      </StackLayout>
    </Page>
  `,
})
export class AppComponent implements OnInit {
  private recherche$ = new Subject<string>();
  pays$!: Observable<Pays[]>;

  constructor(private countryService: CountrySearchService) {}

  ngOnInit(): void {
    this.pays$ = this.recherche$.pipe(
      startWith('Canada'),
      debounceTime(350),
      distinctUntilChanged(),
      switchMap((terme) =>
        this.countryService.rechercherPays(terme).pipe(
          catchError(() => of([]))
        )
      )
    );
  }

  onTextChange(args: any): void {
    const valeur = args?.object?.text ?? '';
    this.recherche$.next(valeur);
  }
}
