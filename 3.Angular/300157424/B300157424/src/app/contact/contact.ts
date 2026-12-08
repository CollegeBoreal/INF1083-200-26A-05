import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  courriel = 'garage@exemple.com';
  telephone = '416-555-0199';
  adresse = '1 Yonge St, Toronto';
}
