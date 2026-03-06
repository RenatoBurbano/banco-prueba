import { Injectable } from '@angular/core';
import { Product } from '../interfaces/product.interface';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private _product!: Product;
  private _mode!: string;

  get productData() {
    return [...[this._product]];
  }

  get modeData() {
    return [...[this._mode]];
  }

  constructor() {}

  setProductData(product: Product) {
    this._product = product;
  }

  setMode(mode: string) {
    this._mode = mode;
  }
}
