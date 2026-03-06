import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductResponse, ProductsResponse } from '../interfaces/product.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductServices {
  private htpp = inject(HttpClient);
  private apiUrl = 'http://localhost:3002/';

  getProducts(): Observable<ProductsResponse> {
    return this.htpp.get<ProductsResponse>(this.apiUrl + 'bp/products');
  }

  addProduct(product: Product): Observable<ProductResponse> {
    return this.htpp.post<ProductResponse>(this.apiUrl + 'bp/products', product);
  }

  modifyProduct(product: Product): Observable<ProductResponse> {
    return this.htpp.put<ProductResponse>(this.apiUrl + 'bp/products/' + product.id, product);
  }

  deleteProduct(productId: string): Observable<ProductResponse> {
    return this.htpp.delete<ProductResponse>(this.apiUrl + 'bp/products/' + productId);
  }
}
