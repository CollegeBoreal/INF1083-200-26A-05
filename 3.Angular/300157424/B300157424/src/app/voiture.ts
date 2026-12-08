import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Modele {
  Make_Name: string;
  Model_Name: string;
}

@Injectable({ providedIn: 'root' })
export class Voiture {
  private http = inject(HttpClient);
  private api = 'https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/';

  getModeles(marque: string): Observable<Modele[]> {
    return this.http
      .get<{ Results: Modele[] }>(this.api + marque + '?format=json')
      .pipe(map(reponse => reponse.Results));
  }
}
