import { Component, NO_ERRORS_SCHEMA, OnInit, inject, signal } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { ApplicationSettings, TextField } from '@nativescript/core';
import { finalize } from 'rxjs';
import { Book, BooksService } from './books.service';

const SAVED_KEY = 'bibliopoche.reading-list';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {
  private readonly books = inject(BooksService);
  readonly topics = [
    { label: 'Mystère', query: 'subject:mystery' },
    { label: 'Fantastique', query: 'subject:fantasy' },
    { label: 'Histoire', query: 'subject:history' },
  ];
  readonly topic = signal(this.topics[0]);
  readonly featured = signal<Book[]>([]);
  readonly results = signal<Book[]>([]);
  readonly saved = signal<Book[]>([]);
  readonly discovering = signal(false);
  readonly searching = signal(false);
  readonly discoveryMessage = signal('');
  readonly searchMessage = signal('Saisis un titre ou un auteur.');

  ngOnInit(): void {
    try {
      const value: unknown = JSON.parse(ApplicationSettings.getString(SAVED_KEY, '[]'));
      if (Array.isArray(value)) {
        this.saved.set(value.filter((book): book is Book =>
          typeof book?.key === 'string' && typeof book?.title === 'string' &&
          typeof book?.author === 'string'));
      }
    } catch {
      this.saved.set([]);
    }
    this.discover(this.topic());
  }

  discover(topic: typeof this.topics[number]): void {
    if (this.discovering()) return;
    this.topic.set(topic);
    this.discovering.set(true);
    this.featured.set([]);
    this.discoveryMessage.set('');
    this.books.search(topic.query).pipe(finalize(() => this.discovering.set(false))).subscribe({
      next: books => {
        this.featured.set(books);
        if (!books.length) this.discoveryMessage.set('Aucun titre trouvé pour ce thème.');
      },
      error: () => this.discoveryMessage.set('Catalogue indisponible. Réessaie en sélectionnant un thème.'),
    });
  }

  search(field: unknown): void {
    if (!(field instanceof TextField) || this.searching()) return;
    const query = (field.text ?? '').trim();
    if (!query) {
      this.searchMessage.set('Saisis un titre ou un auteur.');
      this.results.set([]);
      return;
    }
    field.dismissSoftInput();
    this.searching.set(true);
    this.results.set([]);
    this.searchMessage.set('');
    this.books.search(query).pipe(finalize(() => this.searching.set(false))).subscribe({
      next: books => {
        this.results.set(books);
        if (!books.length) this.searchMessage.set('Aucun livre trouvé.');
      },
      error: () => this.searchMessage.set('Recherche indisponible. Vérifie la connexion et réessaie.'),
    });
  }

  isSaved(key: string): boolean {
    return this.saved().some(book => book.key === key);
  }

  toggle(book: Book): void {
    const updated = this.isSaved(book.key)
      ? this.saved().filter(item => item.key !== book.key)
      : [...this.saved(), book];
    ApplicationSettings.setString(SAVED_KEY, JSON.stringify(updated));
    this.saved.set(updated);
  }
}
