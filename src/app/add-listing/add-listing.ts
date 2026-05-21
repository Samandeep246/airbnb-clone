import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Listing } from '../services/listing';

@Component({
  selector: 'app-add-listing',
  imports: [ReactiveFormsModule],
  templateUrl: './add-listing.html',
  styleUrl: './add-listing.css'
})
export class AddListing {

  // 📘 FormGroup = group of FormControls
  // like a ViewModel in C#
  form: FormGroup;

  constructor(
    private fb: FormBuilder,   // 📘 FormBuilder = helper to create forms
    private listingService: Listing,
    private router: Router
  ) {
    // 📘 define form fields + validation rules
    // like DataAnnotations in C#
    this.form = this.fb.group({
      title:    ['', Validators.required],
      location: ['', Validators.required],
      price:    [0,  [Validators.required, Validators.min(1)]],
      rating:   [5,  [Validators.required, Validators.min(1), Validators.max(5)]],
      image:    ['https://picsum.photos/400/250?random=' + Math.floor(Math.random() * 100)]
    });
  }

  // 📘 called when form is submitted
  onSubmit(): void {
    if (this.form.valid) {
      // 📘 form.value = object with all field values
      this.listingService.addListing(this.form.value);
      this.router.navigate(['/']); // go back home
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  // 📘 helper to check if a field has an error
  // used in template to show error messages
  hasError(field: string, error: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched && control?.hasError(error));
  }
}