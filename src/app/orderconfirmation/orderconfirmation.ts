import { Component } from '@angular/core';
import { Productservice } from '../services/productservice';

@Component({
  selector: 'app-orderconfirmation',
  standalone: false,
  styleUrl: './orderconfirmation.css',
  templateUrl: './orderconfirmation.html',
})
export class Orderconfirmation {


  constructor(private productService: Productservice) {}

  get order() {
    return this.productService.orderConfirmation;
  }


}
