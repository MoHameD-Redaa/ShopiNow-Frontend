import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { CartItem } from '../data/product-data';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-cart-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnInit {
  cartItems: CartItem[] = [];
  subtotal = 0;
  tax = 0;
  total = 0;
  loading = false;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.cartService.cartItems$,
      this.cartService.getCartTotal()
    ]).subscribe(([items, total]) => {
      this.cartItems = items;
      this.subtotal = total;
      this.tax = this.subtotal * 0.08; // 8% tax
      this.total = this.subtotal + this.tax;
    });
  }

  updateQuantity(item: CartItem, quantity: number): void {
    const cartItemId = item.id || item.product.id;
    this.loading = true;
    this.cartService.updateQuantity(cartItemId, quantity).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (error) => {
        console.error('Error updating quantity:', error);
        this.loading = false;
      }
    });
  }

  removeItem(item: CartItem): void {
    const cartItemId = item.id || item.product.id;
    this.loading = true;
    this.cartService.removeFromCart(cartItemId).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (error) => {
        console.error('Error removing item:', error);
        this.loading = false;
      }
    });
  }

  proceedToCheckout(): void {
    if (this.cartItems.length > 0) {
      this.router.navigate(['/checkout']);
    }
  }
}

