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
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    NativeScriptFormsModule, // relie les TextField de NativeScript aux formulaires Angular
    ReactiveFormsModule,     // active [formGroup] et formControlName
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {

  signUpForm!: FormGroup;
  message = '';

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      voiture: [''],
    });
  }

  onButtonTap(): void {
    if (this.signUpForm.invalid) {
      this.message = '⚠️ Courriel valide et utilisateur obligatoires';
      console.log('Formulaire invalide');
      return;
    }
    console.log(JSON.stringify(this.signUpForm.value));
    this.message = '✅ Bienvenue ' + this.signUpForm.value.username + ' !';
  }
}
