import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  NativeScriptRouterModule,
} from '@nativescript/angular';

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule, NativeScriptFormsModule, ReactiveFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {

  signUpForm: FormGroup;
  resultat = '';

  constructor(private formBuilder: FormBuilder) {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
    this.signUpForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
    });
  }

  champInvalide(nom: string): boolean {
    const champ = this.signUpForm.get(nom);
    return !!champ && champ.invalid && (champ.dirty || champ.touched);
  }

  onButtonTap() {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    }
    const { email, username } = this.signUpForm.value;

    // Afficher les champs sur la console
    console.log(JSON.stringify(this.signUpForm.value));
    console.log(`Courriel : ${email}`);
    console.log(`Utilisateur : ${username}`);

    this.resultat = `Inscription envoyée ✔\nCourriel : ${email}\nUtilisateur : ${username}`;
  }

}
