import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-verdict',
  imports: [FormsModule, CommonModule],
  templateUrl: './verdict.html',
  styleUrl: './verdict.css',
})
export class Verdict {

  suspectChoisi = '';

  coupable = 'Marc Tremblay';

  resultat = '';

  score = 0;

  verifier() {

    if (this.suspectChoisi === this.coupable) {

      this.resultat =
        '✅ Félicitations détective ! Vous avez identifié le coupable.';

      this.score = 100;

    } else {

      this.resultat =
        '❌ Mauvaise accusation. Le véritable coupable court toujours.';

      this.score = 0;
    }
  }

}