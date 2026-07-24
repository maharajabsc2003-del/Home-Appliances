import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from "../navbar/navbar.component";
import { CategoriesComponent } from '../categories/categories.component';
import { DealsComponent } from '../deals/deals.component';
import { BrandsComponent } from '../brands/brands.component';
import { WhyChooseUsComponent } from '../why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from '../testimonials/testimonials.component';
import { FooterComponent } from '../footer/footer.component';
import { FurnituresComponent } from '../furnitures/furnitures.component';
import { HomeAppliencesComponent } from '../home-appliences/home-appliences.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, NavbarComponent, CategoriesComponent, FurnituresComponent, HomeAppliencesComponent,
            DealsComponent,  BrandsComponent, WhyChooseUsComponent,TestimonialsComponent,
            FooterComponent,
          ],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  slides = [
    { image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { image: 'https://images.pexels.com/photos/6835090/pexels-photo-6835090.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    { image: 'https://images.pexels.com/photos/6312360/pexels-photo-6312360.jpeg?auto=compress&cs=tinysrgb&w=1600' }
  ];

  stats = [
    { value: '500+', label: 'Products' },
    { value: '10k+', label: 'Happy Customers' },
    { value: '15+', label: 'Years of Trust' },
    { value: '4.7★', label: 'Average Rating' }
  ];
}
