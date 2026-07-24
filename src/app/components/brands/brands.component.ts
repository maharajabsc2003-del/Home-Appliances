import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brands.component.html',
  styleUrls: ['./brands.component.scss']
})
export class BrandsComponent {
  brands: string[] = ['Godrej', 'LG', 'Samsung', 'Whirlpool', 'Bosch', 'IFB', 'Voltas', 'Sony', 'Urban Wood', 'Nilkamal'];
}
