import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-feed-back',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feed-back.component.html',
  styleUrl: './feed-back.component.css'
})
export class FeedBackComponent {

  feedbackForm: any;
  selectedRating = 0;
  selectedFileName = '';
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder) {

    this.feedbackForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      orderId: [''],
      category: ['', Validators.required],
      rating: [0, Validators.required],
      experience: ['', Validators.required],
      agree: [false, Validators.requiredTrue]
    });

  }

  // Strips non-numeric characters as user types, keeps formControl in sync
  onMobileInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^0-9]/g, '');
    input.value = cleaned;
    this.feedbackForm.get('mobile')?.setValue(cleaned);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.selectedFileName = this.selectedFile.name;
    }
  }

  // Maps formControl name -> readable label for error messages
  private fieldLabels: { [key: string]: string } = {
    fullName: 'Full Name',
    mobile: 'Mobile Number',
    email: 'Email Address',
    category: 'Feedback Category',
    experience: 'Share Your Experience',
    agree: 'Agree to Terms checkbox'
  };

  setRating(star: number) {
    this.selectedRating = star;
    this.feedbackForm.patchValue({
      rating: star
    });
  }

  // Returns list of readable names for all currently invalid fields
  private getInvalidFieldNames(): string[] {
    const invalidFields: string[] = [];
    Object.keys(this.fieldLabels).forEach(key => {
      const control = this.feedbackForm.get(key);
      if (control && control.invalid) {
        invalidFields.push(this.fieldLabels[key]);
      }
    });
    return invalidFields;
  }

  submitFeedback() {

    if (this.feedbackForm.invalid) {

      this.feedbackForm.markAllAsTouched();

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
      title: 'Thank You!',
      text: 'Your feedback has been submitted successfully.',
      confirmButtonColor: '#16a34a'
    });

    console.log(this.feedbackForm.value, this.selectedFile);

    this.resetForm();
  }

  resetForm() {
    // Explicit default values so the category <option value=""> matches
    // correctly instead of going null (which was causing it to vanish)
    this.feedbackForm.reset({
      fullName: '',
      mobile: '',
      email: '',
      orderId: '',
      category: '',
      rating: 0,
      experience: '',
      agree: false
    });
    this.selectedRating = 0;
    this.selectedFileName = '';
    this.selectedFile = null;
  }

}