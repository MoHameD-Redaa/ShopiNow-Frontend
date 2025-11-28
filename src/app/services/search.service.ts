import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, products } from '../data/product-data';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private searchResultsSubject = new BehaviorSubject<Product[]>([]);
  public searchResults$ = this.searchResultsSubject.asObservable();

  search(query: string): Product[] {
    if (!query || query.trim().length === 0) {
      this.searchResultsSubject.next([]);
      return [];
    }

    const searchTerm = query.toLowerCase().trim();
    
    // For very short queries (1-2 characters), only search in product names
    // For longer queries, search in name, description, category, and tags
    const isShortQuery = searchTerm.length <= 2;
    
    const results = products
      .map(product => {
        const nameMatch = product.name.toLowerCase().includes(searchTerm);
        
        // For short queries, only match product names
        if (isShortQuery) {
          if (nameMatch) {
            return { product, score: 10, nameMatch: true };
          }
          return null;
        }
        
        // For longer queries, search in all fields
        const descMatch = product.description.toLowerCase().includes(searchTerm);
        const catMatch = product.category.toLowerCase().includes(searchTerm);
        const tagMatch = product.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) || false;
        
        // Calculate match score: name = 10, description = 3, category = 2, tags = 1
        let score = 0;
        if (nameMatch) score += 10;
        if (descMatch) score += 3;
        if (catMatch) score += 2;
        if (tagMatch) score += 1;
        
        if (score === 0) return null;
        
        return { product, score, nameMatch };
      })
      .filter((item): item is { product: Product; score: number; nameMatch: boolean } => item !== null)
      .sort((a, b) => {
        // Sort by: name matches first, then by score
        if (a.nameMatch && !b.nameMatch) return -1;
        if (!a.nameMatch && b.nameMatch) return 1;
        return b.score - a.score;
      })
      .map(item => item.product);

    this.searchResultsSubject.next(results);
    return results;
  }

  getSuggestions(query: string): string[] {
    if (!query || query.trim().length < 2) {
      return [];
    }

    const searchTerm = query.toLowerCase().trim();
    const suggestions = new Set<string>();

    products.forEach(product => {
      if (product.name.toLowerCase().includes(searchTerm)) {
        suggestions.add(product.name);
      }
      if (product.category.toLowerCase().includes(searchTerm)) {
        suggestions.add(product.category);
      }
      product.tags?.forEach(tag => {
        if (tag.toLowerCase().includes(searchTerm)) {
          suggestions.add(tag);
        }
      });
    });

    return Array.from(suggestions).slice(0, 5);
  }

  clearResults(): void {
    this.searchResultsSubject.next([]);
  }
}

