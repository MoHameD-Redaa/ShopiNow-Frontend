import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProductCardComponent } from '../components/product-card.component';
import { Product, products, categories } from '../data/product-data';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  
  // Filters
  selectedCategory = 'all';
  selectedSort = 'relevance';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  minRating = 0;
  
  readonly categories = categories;
  readonly sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest Arrivals' }
  ];

  ngOnInit(): void {
    // Initialize products immediately - no delays
    this.allProducts = products.filter((product) => product.featured);
    // Apply filters to initialize filteredProducts
    this.applyFilters();
  }

  applyFilters(): void {
    if (!this.allProducts || this.allProducts.length === 0) {
      this.filteredProducts = [];
      return;
    }

    let filtered = [...this.allProducts];

    // Category filter
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }

    // Price filter
    if (this.minPrice !== null && this.minPrice > 0) {
      filtered = filtered.filter(p => p.price >= this.minPrice!);
    }
    if (this.maxPrice !== null && this.maxPrice > 0) {
      filtered = filtered.filter(p => p.price <= this.maxPrice!);
    }

    // Rating filter
    if (this.minRating > 0) {
      filtered = filtered.filter(p => p.rating >= this.minRating);
    }

    // Sort
    filtered = this.sortProducts(filtered, this.selectedSort);

    this.filteredProducts = [...filtered];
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
      case 'newest':
        return sorted;
      default:
        return sorted;
    }
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.selectedCategory = 'all';
    this.selectedSort = 'relevance';
    this.minPrice = null;
    this.maxPrice = null;
    this.minRating = 0;
    this.applyFilters();
  }
}

