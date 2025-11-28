import { Routes } from '@angular/router';

import { AuthPageComponent } from './pages/auth-page.component';
import { CartPageComponent } from './pages/cart-page.component';
import { CategoryPageComponent } from './pages/category-page.component';
import { CheckoutPageComponent } from './pages/checkout-page.component';
import { HomePageComponent } from './pages/home-page.component';
import { ProductDetailPageComponent } from './pages/product-detail-page.component';
import { AccountPageComponent } from './pages/account-page.component';
import { SearchResultsPageComponent } from './pages/search-results-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'search', component: SearchResultsPageComponent },
  { path: 'category/:category', component: CategoryPageComponent },
  { path: 'product/:id', component: ProductDetailPageComponent },
  { path: 'cart', component: CartPageComponent },
  { path: 'checkout', component: CheckoutPageComponent },
  { path: 'account', component: AccountPageComponent },
  { path: 'auth/login', component: AuthPageComponent },
  { path: 'auth/register', component: AuthPageComponent },
  { path: '**', redirectTo: '' }
];
