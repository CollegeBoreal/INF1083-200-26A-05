import { Component, inject, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';

@Component({
  selector: 'ns-inscription',
  templateUrl: './inscription.component.html',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, ReactiveFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class InscriptionComponent {
  private readonly formBuilder = inject(FormBuilder);

  readonly signUpForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  readonly message = signal('');

  onButtonTap(): void {
    if (this.signUpForm.invalid) {
      this.message.set('⚠️ Entre un courriel valide et un nom d’utilisateur.');
      return;
    }

    this.message.set('✅ Formulaire validé !');
  }
}