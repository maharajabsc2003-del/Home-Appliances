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
  selector: 'app-furnitures',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './furnitures.component.html',
  styleUrl: './furnitures.component.css'
})
export class FurnituresComponent {

  furnitureProducts: Product[] = [
    { name: 'Velvet 3-Seater Sofa', price: '₹24,999', oldPrice: '₹32,000', rating: 4.5, image: 'https://images.pexels.com/photos/6312357/pexels-photo-6312357.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'King Size Wooden Bed', price: '₹19,999', rating: 4.3, image: 'https://images.pexels.com/photos/5824522/pexels-photo-5824522.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: '6-Seater Dining Table Set', price: '₹27,499', rating: 4.4, image: 'https://images.pexels.com/photos/11125359/pexels-photo-11125359.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Ergonomic Study Chair', price: '₹8,499', oldPrice: '₹10,999', rating: 4.2, image: 'https://images.pexels.com/photos/31236091/pexels-photo-31236091.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Modern Lounge Sofa Set', price: '₹42,999', rating: 4.6, image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { name: 'Minimalist Bedroom Set', price: '₹31,999', oldPrice: '₹38,999', rating: 4.5, image: 'https://images.pexels.com/photos/2029694/pexels-photo-2029694.jpeg?auto=compress&cs=tinysrgb&w=600' }
  ];

  stars(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }
}