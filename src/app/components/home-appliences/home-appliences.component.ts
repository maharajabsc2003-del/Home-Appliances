import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  price: string;
  oldPrice?: string;
  rating: number;
  image: string;
}

@Component({
  selector: 'app-home-appliences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-appliences.component.html',
  styleUrl: './home-appliences.component.css'
})
export class HomeAppliencesComponent {

  applianceProducts: Product[] = [
    { name: 'Double Door Refrigerator 350L', price: '₹28,499', oldPrice: '₹34,999', rating: 4.6, image: 'https://images.pexels.com/photos/5825422/pexels-photo-5825422.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Front Load Washing Machine 7kg', price: '₹21,999', oldPrice: '₹25,500', rating: 4.7, image: 'https://images.pexels.com/photos/7614539/pexels-photo-7614539.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: '1.5 Ton Split Air Conditioner', price: '₹33,999', oldPrice: '₹38,999', rating: 4.5, image: 'https://images.pexels.com/photos/6316065/pexels-photo-6316065.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: '55" 4K Smart LED TV', price: '₹36,999', rating: 4.6, image: 'https://images.pexels.com/photos/19866446/pexels-photo-19866446.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Mixer Grinder + Kitchen Combo', price: '₹4,499', oldPrice: '₹5,999', rating: 4.3, image: 'https://images.pexels.com/photos/4816319/pexels-photo-4816319.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Espresso Coffee Maker', price: '₹6,999', rating: 4.4, image: 'https://images.pexels.com/photos/5825346/pexels-photo-5825346.jpeg?auto=compress&cs=tinysrgb&w=600' }
  ];

  stars(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }
}