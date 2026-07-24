import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-choose-us.component.html',
  styleUrls: ['./why-choose-us.component.scss']
})
export class WhyChooseUsComponent {
  features: Feature[] = [
    { icon: 'bi-truck', title: 'Free Home Delivery', desc: 'On all furniture and major appliance orders across the city.' },
    { icon: 'bi-shield-check', title: 'Warranty Assured', desc: 'Genuine manufacturer warranty on every appliance we sell.' },
    { icon: 'bi-arrow-repeat', title: 'Easy Returns', desc: '7-day hassle-free replacement on eligible products.' },
    { icon: 'bi-headset', title: '24/7 Support', desc: 'Our team is here to help before and after your purchase.' }
  ];
}
