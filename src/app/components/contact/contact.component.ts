import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  contactForm: any;

  productCategories: string[] = [
    'Living Room Furniture',
    'Bedroom Furniture',
    'Dining & Kitchen Furniture',
    'Office Furniture',
    'Outdoor Furniture',
    'Home Appliances',
    'Kitchen Appliances',
    'Modular Kitchen',
    'Interior Design Consultation',
    'Other'
  ];

  // Maps formControl name -> readable label for SweetAlert error messages
  private fieldLabels: { [key: string]: string } = {
    fullName: 'Full Name',
    mobile: 'Mobile Number',
    email: 'Email Address',
    agree: 'Agree to Terms checkbox'
  };

  constructor(private fb: FormBuilder) {

    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      productCategory: [''],
      city: ['', [Validators.pattern('^[a-zA-Z ]*$')]],
      message: [''],
      agree: [false, Validators.requiredTrue]
    });

  }

  // Strips non-numeric characters as user types, keeps formControl in sync
  onMobileInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^0-9]/g, '');
    input.value = cleaned;
    this.contactForm.get('mobile')?.setValue(cleaned);
  }

  // Blocks non-letter characters for name / city fields
  onLettersOnlyInput(event: Event, controlName: string) {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^a-zA-Z ]/g, '');
    input.value = cleaned;
    this.contactForm.get(controlName)?.setValue(cleaned);
  }

  // Returns list of readable names for all currently invalid required fields
  private getInvalidFieldNames(): string[] {
    const invalidFields: string[] = [];
    Object.keys(this.fieldLabels).forEach(key => {
      const control = this.contactForm.get(key);
      if (control && control.invalid) {
        invalidFields.push(this.fieldLabels[key]);
      }
    });
    return invalidFields;
  }

  submitContact() {

    if (this.contactForm.invalid) {

      this.contactForm.markAllAsTouched();

      const invalidFields = this.getInvalidFieldNames();

      Swal.fire({
        icon: 'error',
        title: 'Required Fields Missing',
        html: `Please check the following field(s):<br><b>${invalidFields.join(', ')}</b>`,
        confirmButtonColor: '#D90000'
      });

      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'Thank you for contacting HomeNest. Our team will get back to you shortly.',
      confirmButtonColor: '#499A13',
      timer: 3000,
      timerProgressBar: true
    });

    console.log(this.contactForm.value);

    this.resetForm();
  }

  resetForm() {
    // Explicit default values so the "Select Category" option matches
    // correctly instead of going null (would otherwise vanish)
    this.contactForm.reset({
      fullName: '',
      mobile: '',
      email: '',
      productCategory: '',
      city: '',
      message: '',
      agree: false
    });
  }

}