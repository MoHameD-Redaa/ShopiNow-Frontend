import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import { CartItem, Product } from '../data/product-data';
import { ApiService, CartItemDto } from './api.service';
import { AuthService } from './auth.service';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private productService: ProductService
  ) {
    if (this.authService.isAuthenticated()) {
      this.loadCartFromServer();
    } else {
      // Fallback to localStorage for non-authenticated users
      this.loadCartFromStorage();
    }
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  getCartCount(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => items.reduce((total, item) => total + item.quantity, 0))
    );
  }

  getCartTotal(): Observable<number> {
    return this.cartItems$.pipe(
      map(items => items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ))
    );
  }

  addToCart(product: Product, quantity: number = 1): Observable<void> {
    if (!this.authService.isAuthenticated()) {
      // Fallback to localStorage
      return this.addToCartLocal(product, quantity);
    }

    // Find product numeric ID from backend and add to cart
    return this.getProductBackendId(product).pipe(
      switchMap(productId => {
        if (!productId) {
          // Fallback to local storage if product ID not found
          return this.addToCartLocal(product, quantity);
        }

        return this.apiService.addToCart(productId, quantity).pipe(
          tap(() => this.loadCartFromServer()),
          map(() => void 0),
          catchError(error => {
            console.error('Error adding to cart:', error);
            // Fallback to local storage
            return this.addToCartLocal(product, quantity);
          })
        );
      }),
      catchError(() => {
        // Fallback to local storage on error
        return this.addToCartLocal(product, quantity);
      })
    );
  }

  removeFromCart(cartItemId: number | string): Observable<void> {
    if (!this.authService.isAuthenticated()) {
      return this.removeFromCartLocal(cartItemId as string);
    }

    return this.apiService.removeFromCart(cartItemId as number).pipe(
      tap(() => this.loadCartFromServer()),
      map(() => void 0),
      catchError(error => {
        console.error('Error removing from cart:', error);
        return this.removeFromCartLocal(cartItemId as string);
      })
    );
  }

  updateQuantity(cartItemId: number | string, quantity: number): Observable<void> {
    if (quantity <= 0) {
      return this.removeFromCart(cartItemId);
    }

    if (!this.authService.isAuthenticated()) {
      return this.updateQuantityLocal(cartItemId as string, quantity);
    }

    return this.apiService.updateCartItemQuantity(cartItemId as number, quantity).pipe(
      tap(() => this.loadCartFromServer()),
      map(() => void 0),
      catchError(error => {
        console.error('Error updating cart:', error);
        return this.updateQuantityLocal(cartItemId as string, quantity);
      })
    );
  }

  clearCart(): Observable<void> {
    if (!this.authService.isAuthenticated()) {
      this.cartItemsSubject.next([]);
      this.saveCartToStorage([]);
      return of();
    }

    return this.apiService.clearCart().pipe(
      tap(() => {
        this.cartItemsSubject.next([]);
      }),
      map(() => void 0),
      catchError(error => {
        console.error('Error clearing cart:', error);
        this.cartItemsSubject.next([]);
        this.saveCartToStorage([]);
        return of();
      })
    );
  }

  private loadCartFromServer(): void {
    this.apiService.getCartItems().subscribe({
      next: (items) => {
        const converted = items.map(item => this.convertToCartItem(item));
        this.cartItemsSubject.next(converted);
      },
      error: (error) => {
        console.error('Error loading cart:', error);
        this.loadCartFromStorage();
      }
    });
  }

  private convertToCartItem(dto: CartItemDto): CartItem {
    return {
      id: dto.id, // Preserve backend cart item ID
      product: {
        id: dto.product.productId || dto.product.id.toString(),
        name: dto.product.name,
        category: dto.product.category,
        description: dto.product.description,
        price: dto.product.price,
        oldPrice: dto.product.oldPrice,
        rating: dto.product.rating,
        reviews: dto.product.reviewsCount,
        image: dto.product.imageUrl,
        badges: dto.product.badges,
        tags: dto.product.tags,
        featured: dto.product.featured
      },
      quantity: dto.quantity
    };
  }

  private getProductBackendId(product: Product): Observable<number | null> {
    // Try to extract numeric ID from product.id (could be "smartwatch-neo" or "1")
    const numericId = parseInt(product.id);
    if (!isNaN(numericId)) {
      return of(numericId);
    }
    
    // If product.id is a string like "smartwatch-neo", search for it in the product list
    return this.productService.getProducts().pipe(
      map(products => {
        const found = products.find(p => p.id === product.id);
        if (found) {
          // Try to extract numeric ID from found product
          const id = parseInt(found.id);
          return !isNaN(id) ? id : null;
        }
        return null;
      }),
      catchError(() => of(null))
    );
  }

  // Local storage fallback methods
  private loadCartFromStorage(): void {
    try {
      const stored = localStorage.getItem('shopinow_cart');
      const items = stored ? JSON.parse(stored) : [];
      this.cartItemsSubject.next(items);
    } catch {
      this.cartItemsSubject.next([]);
    }
  }

  private saveCartToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem('shopinow_cart', JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }

  private addToCartLocal(product: Product, quantity: number): Observable<void> {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentItems.push({ product, quantity });
    }

    this.cartItemsSubject.next([...currentItems]);
    this.saveCartToStorage(this.cartItemsSubject.value);
    return of();
  }

  private removeFromCartLocal(productId: string): Observable<void> {
    const currentItems = this.cartItemsSubject.value.filter(
      item => item.product.id !== productId
    );
    this.cartItemsSubject.next(currentItems);
    this.saveCartToStorage(currentItems);
    return of();
  }

  private updateQuantityLocal(productId: string, quantity: number): Observable<void> {
    const currentItems = this.cartItemsSubject.value.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.cartItemsSubject.next(currentItems);
    this.saveCartToStorage(currentItems);
    return of();
  }
}

