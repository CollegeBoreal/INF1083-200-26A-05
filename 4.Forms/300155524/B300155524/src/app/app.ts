import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  soumis = signal(false);

  formulaire = new FormGroup({
    nom: new FormControl('Mohand Cherif Berihan', [Validators.required, Validators.minLength(3)]),
    matricule: new FormControl('300155524', [Validators.required, Validators.pattern(/^\d{9}$/)]),
    courriel: new FormControl('', [Validators.required, Validators.email]),
    cours: new FormControl('INF1083-200-26A-05', [Validators.required]),
    commentaire: new FormControl('', [Validators.required, Validators.minLength(5)]),
  });

  onSubmit() {
    if (this.formulaire.valid) {
      this.soumis.set(true);
    } else {
      this.formulaire.markAllAsTouched();
    }
  }

  reinitialiser() {
    this.formulaire.reset({
      nom: 'Mohand Cherif Berihan',
      matricule: '300155524',
      cours: 'INF1083-200-26A-05',
    });
    this.soumis.set(false);
  }
}
