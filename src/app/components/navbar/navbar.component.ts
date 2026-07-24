import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule,
            RouterModule,

            ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  
  
  
  furnitureMenu = ['Living Room', 'Bedroom', 'Dining Sets', 'Office Furniture', 'View All Furniture'];
  applianceMenu = ['Refrigerators', 'Washing Machines', 'Air Conditioners', 'Televisions', 'Kitchen Appliances', 'View All Appliances'];







}
