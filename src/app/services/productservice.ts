import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


export interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand?: string;
  rating: number;
  stock: number;
  discountPercentage: number;
  thumbnail: string;
}


@Injectable({
  providedIn: 'root'
})


export class Productservice {
orderConfirmation: any = null;
apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  cart: { product: IProduct; quantity: number }[] = [];

addToCart(product: IProduct) {

  const item = this.cart.find(
    item => item.product.id === product.id
  );

  if (item) {
    item.quantity++;
  } else {
    this.cart.push({
      product: product,
      quantity: 1
    });
  }

}
getProducts(category: string) {
  return this.http.get<{ products: IProduct[] }>(
    `${this.apiUrl}/category/${category}`
  );
}
getProductById(id: number) {
  return this.http.get<IProduct>(
    `${this.apiUrl}/${id}`
  );
}
placeOrder(order: any) {
  return this.http.post<any>(
    'https://dummyjson.com/carts/add',
    order
  );
}
updateProduct(id: number, product: IProduct) {
  return this.http.put<IProduct>(
    `${this.apiUrl}/${id}`,
    product
  );
}
deleteProduct(id: number) {
  return this.http.delete<IProduct>(
    `${this.apiUrl}/${id}`
  );
}
}
