import { Routes } from '@angular/router';

import { FeedBackComponent } from './components/feed-back/feed-back.component';
import { HeroComponent } from './components/hero/hero.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { DealsComponent } from './components/deals/deals.component';
import { BrandsComponent } from './components/brands/brands.component';
import { WhyChooseUsComponent } from './components/why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FooterComponent } from './components/footer/footer.component';
import { ContactComponent } from './components/contact/contact.component';
import { FurnituresComponent } from './components/furnitures/furnitures.component';
import { HomeAppliencesComponent } from './components/home-appliences/home-appliences.component';


export const routes: Routes = [

  {
    path: '',
    component: HeroComponent
  },

  {
    path: 'feed-back',
    component: FeedBackComponent
  },

  {
    path: 'categories',
    component: CategoriesComponent
  },


  {
    path: 'deals',
    component: DealsComponent
  },
  {
    path: 'why-us',
    component: WhyChooseUsComponent
  },
  {
    path: 'brands',
    component: BrandsComponent
  },
  {
    path: 'testimonials',
    component: TestimonialsComponent
  },
  {
    path: 'footer',
    component: FooterComponent
  },

  {
    path: 'contact',
    component: ContactComponent
  },

    {
    path: 'furnitures',
    component: FurnituresComponent
  },

    {
    path: 'home-appliences',
    component: HomeAppliencesComponent
  },


];
