import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, ReactiveFormsModule],
  schemas: [NO_ERRORS_SCHEMA]
})
export class HomeComponent {
  signUpForm = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required]
  });

  message = '';

  onButtonTap() {
    if (this.signUpForm.invalid) {
      this.message = 'Veuillez remplir correctement les champs.';
      return;
    }

    console.log(JSON.stringify(this.signUpForm.value));
    this.message = 'Inscription reussie !';
  }
}
