import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

interface Deal {
  name: string;
  image: string;
  price: string;
  oldPrice: string;
  discount: string;
  tag: 'Furniture' | 'Appliance';
}

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule,],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './deals.component.html',
  styleUrls: ['./deals.component.scss']
})
export class DealsComponent {
  deals: Deal[] = [
    {
      name: '3-Seater Fabric Sofa',
      image: 'https://images.pexels.com/photos/6438748/pexels-photo-6438748.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹24,999', oldPrice: '₹32,000', discount: '22% OFF', tag: 'Furniture'
    },
    {
      name: 'Double Door Refrigerator 350L',
      image: 'https://images.pexels.com/photos/6835090/pexels-photo-6835090.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹28,499', oldPrice: '₹34,999', discount: '19% OFF', tag: 'Appliance'
    },
    {
      name: 'Front Load Washing Machine 7kg',
      image: 'https://images.pexels.com/photos/7614539/pexels-photo-7614539.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹21,999', oldPrice: '₹25,500', discount: '14% OFF', tag: 'Appliance'
    },
    {
      name: 'King Size Wooden Bed',
      image: 'https://images.pexels.com/photos/2029694/pexels-photo-2029694.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹19,999', oldPrice: '₹26,500', discount: '25% OFF', tag: 'Furniture'
    },
    {
      name: '55" 4K Smart LED TV',
      image: 'https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹36,999', oldPrice: '₹45,999', discount: '20% OFF', tag: 'Appliance'
    },
    {
      name: '6-Seater Dining Table Set',
      image: 'https://images.pexels.com/photos/3968056/pexels-photo-3968056.jpeg?auto=compress&cs=tinysrgb&w=500',
      price: '₹27,499', oldPrice: '₹35,000', discount: '21% OFF', tag: 'Furniture'
    }
  ];
}
