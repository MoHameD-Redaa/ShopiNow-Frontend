import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CartService } from '../services/cart.service';
import { ProductCardComponent } from '../components/product-card.component';
import { Product, products } from '../data/product-data';

@Component({
  standalone: true,
  selector: 'app-product-detail-page',
  imports: [CommonModule, FormsModule, RouterLink, ProductCardComponent],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss'
})
export class ProductDetailPageComponent {
  product?: Product;
  quantity: number = 1;
  quantityOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.product = products.find((item) => item.id === id);
      this.quantity = 1; // Reset quantity when product changes
    });
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
    }
  }

  get relatedProducts(): Product[] {
    if (!this.product) return [];
    return products
      .filter(p => p.category === this.product?.category && p.id !== this.product?.id)
      .slice(0, 4);
  }
}

