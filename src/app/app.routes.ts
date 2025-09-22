import { Routes } from '@angular/router';
import { ProductListComponent } from './products/product-list/product-list';
import { ProductDetailsComponent } from './products/product-details/product-details';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: '**', redirectTo: '/products' } // Redirects any unmatched route to the products list
];
