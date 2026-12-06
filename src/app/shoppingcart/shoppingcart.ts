import { Component } from '@angular/core';
import { IProduct, Productservice } from '../services/productservice';
import { Router } from '@angular/router';
@Component({
  selector: 'app-shoppingcart',
  standalone: false,
  styleUrl: './shoppingcart.css',
  templateUrl: './shoppingcart.html',
})
export class Shoppingcart {

constructor(private productService: Productservice,  private router: Router) {}

  get cart() {
    return this.productService.cart;
  }

  increaseQuantity(id: number) {

    const item = this.cart.find(
      item => item.product.id === id
    );

    if (item) {
      item.quantity++;
    }

  }

  decreaseQuantity(id: number) {

    const item = this.cart.find(
      item => item.product.id === id
    );

    if (item && item.quantity > 1) {
      item.quantity--;
    }

  }


  getPrice(product: IProduct) {

    return Number((
      product.price -
      (product.price * product.discountPercentage / 100)
    ).toFixed(2));

  }

  getTotal() {

    return this.cart.reduce(
      (total, item) =>
        total + this.getPrice(item.product) * item.quantity,
      0
    );

  }
  customerName = '';
email = '';
phone = '';
address = '';

placeOrder() {

  const order = {
    userId: 1,

    products: this.cart.map(item => ({
      id: item.product.id,
      quantity: item.quantity
    }))
  };

  this.productService.placeOrder(order).subscribe(data => {

    this.productService.orderConfirmation = {
      id: data.id,
      customerName: this.customerName,
      address: this.address,
      products: data.products,
      totalPrice: data.discountedTotal
    };

    this.router.navigate(['/orderconfirmation']);

  });

}

}
