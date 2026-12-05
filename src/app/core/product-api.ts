import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { localize } from './localize';
import { LocalizedProduct, Product, ProductsResponse } from './product';

const apiUrl = 'https://dummyjson.com/products';
const catalogFields = 'title,description,category,price,discountPercentage,stock,brand,thumbnail,images';

@Injectable({ providedIn: 'root' })
export class ProductApi {
  readonly catalog = httpResource<LocalizedProduct[]>(() => `${apiUrl}?limit=0&select=${catalogFields}`, {
    parse: response => (response as ProductsResponse).products.map(localize),
  });

  productResource(id: () => string) {
    return httpResource<LocalizedProduct>(() => `${apiUrl}/${encodeURIComponent(id())}`, {
      parse: response => localize(response as Product),
    });
  }
}
