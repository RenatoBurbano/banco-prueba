import { Routes } from '@angular/router';
import { ProductsList } from './pages/products-list/products-list';
import { AddModifyProduct } from './pages/product/product';

export const routes: Routes = [
  { path: '', component: ProductsList },
  { path: 'product', component: AddModifyProduct },
  { path: '**', redirectTo: '' },
];
