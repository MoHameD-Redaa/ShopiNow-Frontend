import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductCardComponent } from '../components/product-card.component';
import { Product, categories } from '../data/product-data';
import { SearchService } from '../services/search.service';

@Component({
  standalone: true,
  selector: 'app-search-results',
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './search-results-page.component.html',
  styleUrl: './search-results-page.component.scss'
})
export class SearchResultsPageComponent implements OnInit {
  searchQuery = '';
  results: Product[] = [];
  filteredResults: Product[] = [];
  isLoading = false;
  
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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private searchService: SearchService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const query = params['q'] || '';
      const category = params['category'] || '';
      this.searchQuery = query;
      
      // Set category filter if provided in query params
      if (category && category !== 'all') {
        this.selectedCategory = category;
      } else {
        this.selectedCategory = 'all';
      }
      
      if (query) {
        // Perform search, which will apply filters with the current selectedCategory
        this.performSearch(query);
      } else {
        this.results = [];
        this.filteredResults = [];
      }
    });
  }

  performSearch(query: string): void {
    if (!query || query.trim().length === 0) {
      this.results = [];
      this.filteredResults = [];
      this.isLoading = false;
      return;
    }

    // Show loading only for very brief moment, then execute immediately
    this.isLoading = true;
    
    // Use setTimeout with 0ms to allow UI to update, then execute search
    setTimeout(() => {
      this.results = this.searchService.search(query);
      // Apply filters with current filter settings (including category from query params)
      this.applyFilters();
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 0);
  }

  applyFilters(): void {
    if (!this.results || this.results.length === 0) {
      this.filteredResults = [];
      this.cdr.detectChanges();
      return;
    }

    // Start with all search results
    let filtered = [...this.results];

    // Category filter - check if category is selected and not 'all'
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      const beforeCount = filtered.length;
      filtered = filtered.filter(p => {
        const matches = p.category === this.selectedCategory;
        return matches;
      });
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

    // Update filtered results - create completely new array reference to trigger change detection
    this.filteredResults = [...filtered];
    // Force change detection
    this.cdr.detectChanges();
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
        return sorted; // Would need a date field for this
      default:
        return sorted;
    }
  }

  onFilterChange(): void {
    // Apply filters immediately
    this.applyFilters();
  }


  clearFilters(): void {
    this.selectedCategory = 'all';
    this.selectedSort = 'relevance';
    this.minPrice = null;
    this.maxPrice = null;
    this.minRating = 0;
    // Apply filters immediately without animation frame for instant feedback
    let filtered = [...this.results];
    filtered = this.sortProducts(filtered, this.selectedSort);
    this.filteredResults = filtered;
  }
}

