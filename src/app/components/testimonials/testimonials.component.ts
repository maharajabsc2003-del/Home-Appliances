import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  avatar: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    { name: 'Priya Sharma', location: 'Chennai', quote: 'Bought our whole living room set plus a fridge — delivery and installation were smooth and on time.', avatar: 'https://i.pravatar.cc/150?img=47' },
    { name: 'Arun Kumar', location: 'Villivakkam', quote: 'Great prices on washing machines and the staff helped me pick the right one for my family size.', avatar: 'https://i.pravatar.cc/150?img=12' },
    { name: 'Divya Raj', location: 'Chennai', quote: 'Loved the furniture quality. The dining set looks even better in person than online.', avatar: 'https://i.pravatar.cc/150?img=32' }
  ];
}
