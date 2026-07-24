import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


interface Category {
  name: string;
  icon: string;
  itemCount: string;
  image: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterModule,],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent {
  furnitureCategories: Category[] = [
    { name: 'Living Room', icon: 'bi-house-door-fill', itemCount: '120+ items', image: 'https://images.pexels.com/photos/6970077/pexels-photo-6970077.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Bedroom', icon: 'bi-moon-stars-fill', itemCount: '95+ items', image: 'https://images.pexels.com/photos/7598137/pexels-photo-7598137.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Dining Sets', icon: 'bi-cup-hot-fill', itemCount: '60+ items', image: 'https://images.pexels.com/photos/11125359/pexels-photo-11125359.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Office Furniture', icon: 'bi-briefcase-fill', itemCount: '40+ items', image: 'https://images.pexels.com/photos/20348131/pexels-photo-20348131.jpeg?auto=compress&cs=tinysrgb&w=600' }
  ];

  applianceCategories: Category[] = [
    { name: 'Refrigerators', icon: 'bi-snow', itemCount: '50+ items', image: 'https://images.pexels.com/photos/5825422/pexels-photo-5825422.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Washing Machines', icon: 'bi-droplet-fill', itemCount: '35+ items', image: 'https://images.pexels.com/photos/7614539/pexels-photo-7614539.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Air Conditioners', icon: 'bi-wind', itemCount: '45+ items', image: 'https://images.pexels.com/photos/6316065/pexels-photo-6316065.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Kitchen Appliances', icon: 'bi-egg-fried', itemCount: '80+ items', image: 'https://images.pexels.com/photos/4816319/pexels-photo-4816319.jpeg?auto=compress&cs=tinysrgb&w=600' }
  ];
}
