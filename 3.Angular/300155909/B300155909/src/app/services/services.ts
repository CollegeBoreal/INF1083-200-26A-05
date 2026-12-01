import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {
  private http = inject(HttpClient);
  users: ApiUser[] = [];
  loading = true;
  error = '';

  services = [
    { titre: 'Développement Web', description: 'Créer des sites modernes et interactifs avec Angular.', icone: '💻' },
    { titre: 'Conception responsive', description: 'Adapter les interfaces aux mobiles, tablettes et ordinateurs.', icone: '📱' },
    { titre: 'Organisation', description: 'Structurer le code avec des composants réutilisables.', icone: '🧩' }
  ];

  ngOnInit(): void {
    this.http.get<ApiUser[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: (data) => { this.users = data; this.loading = false; },
        error: () => { this.error = 'Impossible de charger les utilisateurs.'; this.loading = false; }
      });
  }
}
