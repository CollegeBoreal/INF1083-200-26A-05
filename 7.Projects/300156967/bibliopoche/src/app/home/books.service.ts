import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, timeout } from 'rxjs';

export interface Book {
  key: string;
  title: string;
  author: string;
  year?: number;
}

interface SearchResponse {
  docs: { key: string; title: string; author_name?: string[]; first_publish_year?: number }[];
}

@Injectable({ providedIn: 'root' })
export class BooksService {
  private readonly http = inject(HttpClient);

  search(query: string) {
    return this.http.get<SearchResponse>('https://openlibrary.org/search.json', {
      params: { q: query, fields: 'key,title,author_name,first_publish_year', limit: 12 },
    }).pipe(
      timeout(15000),
      map(response => response.docs.map(doc => ({
        key: doc.key,
        title: doc.title,
        author: (doc.author_name ?? []).slice(0, 2).join(', ') || 'Auteur inconnu',
        year: doc.first_publish_year,
      }))),
    );
  }
}
