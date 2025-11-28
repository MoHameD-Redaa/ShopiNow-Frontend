import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { accountHighlights } from '../data/product-data';

@Component({
  standalone: true,
  selector: 'app-account-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './account-page.component.html',
  styleUrl: './account-page.component.scss'
})
export class AccountPageComponent {
  readonly highlights = accountHighlights;
  readonly recentOrders = [
    { id: '#3041', status: 'Out for delivery', total: '$198', eta: 'Today • 9pm' },
    { id: '#3034', status: 'Processing', total: '$120', eta: 'Tomorrow' },
    { id: '#3029', status: 'Delivered', total: '$85', eta: 'Delivered 2 days ago' }
  ];
}

