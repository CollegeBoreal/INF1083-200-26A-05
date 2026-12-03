import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, timeout } from 'rxjs';

export interface Oeuvre {
  id: number;
  titre: string;
  artiste: string;
  imageUrl: string;
}

interface ReponseMusee {
  data: {
    id: number;
    title: string;
    creators?: { description: string }[];
    images?: { web?: { url: string } };
  }[];
}

@Injectable({ providedIn: 'root' })
export class MuseeService {
  private readonly http = inject(HttpClient);

  rechercher(motCle: string): Observable<Oeuvre[]> {
    return this.http.get<ReponseMusee>(
      'https://openaccess-api.clevelandart.org/api/artworks/',
      {
        params: {
          q: motCle.trim(),
          has_image: 1,
          cc0: 1,
          limit: 15,
        },
      },
    ).pipe(
      timeout(15000),
      map(({ data }) =>
        data.flatMap((oeuvre) => {
          const imageUrl = oeuvre.images?.web?.url;
          if (!imageUrl) {
            return [];
          }

          return [{
            id: oeuvre.id,
            titre: oeuvre.title,
            artiste: oeuvre.creators?.[0]?.description || 'Artiste non renseigné',
            imageUrl,
          }];
        }),
      ),
    );
  }
}