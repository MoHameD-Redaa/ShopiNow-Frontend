import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { categories, products, Product } from '../data/product-data';
import { ProductCardComponent } from '../components/product-card.component';

@Component({
  standalone: true,
  selector: 'app-category-page',
  imports: [CommonModule, FormsModule, RouterLink, ProductCardComponent],
  templateUrl: './category-page.component.html',
  styleUrl: './category-page.component.scss'
})
export class CategoryPageComponent {
  readonly categories = categories;
  selectedCategoryId = categories[0].id;
  filteredProducts: Product[] = [];
  selectedSort = 'relevance';
  
  readonly sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' }
  ];

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const category = params.get('category');
      if (category) {
        this.selectedCategoryId = category;
        this.filterProducts();
      } else {
        // Initialize with first category if no param
        this.filterProducts();
      }
    });
  }

  get selectedCategory() {
    return (
      this.categories.find((category) => category.id === this.selectedCategoryId) ??
      this.categories[0]
    );
  }

  filterProducts(): void {
    let filtered = products.filter(
      (product) => product.category === this.selectedCategoryId
    );
    
    // Sort products
    filtered = this.sortProducts(filtered, this.selectedSort);
    
    this.filteredProducts = filtered;
  }

  sortProducts(products: Product[], sortBy: string): Product[] {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }

  onSortChange(): void {
    this.filterProducts();
  }
}

