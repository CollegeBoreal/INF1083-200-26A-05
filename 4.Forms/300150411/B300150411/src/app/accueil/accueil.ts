
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  bookingForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      phone: ['', Validators.required],
      carType: ['', Validators.required],
      pickupLocation: ['', Validators.required],
      pickupDate: ['', Validators.required],
      returnDate: ['', Validators.required],
      insurance: [false]
    });
  }

  
onBookNow() {
  if (this.bookingForm.invalid) {
    alert('Please complete all required fields.');
    return;
  }

  const pickup = this.bookingForm.value.pickupDate;
  const returnDate = this.bookingForm.value.returnDate;

  if (returnDate <= pickup) {
    alert('Return date must be after pick-up date.');
    return;
  }

  alert('Your booking has been submitted!');
  console.log(this.bookingForm.value);
}

}