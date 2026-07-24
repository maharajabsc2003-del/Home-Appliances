import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { DealsComponent } from './components/deals/deals.component';
import { BrandsComponent } from './components/brands/brands.component';
import { WhyChooseUsComponent } from './components/why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FooterComponent } from './components/footer/footer.component';
import { FurnituresComponent } from './components/furnitures/furnitures.component';
import { HomeAppliencesComponent } from './components/home-appliences/home-appliences.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    HeroComponent,
    CategoriesComponent,
    DealsComponent,
    BrandsComponent,
    WhyChooseUsComponent,
    TestimonialsComponent,
    FooterComponent,
    FurnituresComponent,
    HomeAppliencesComponent,
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {}
