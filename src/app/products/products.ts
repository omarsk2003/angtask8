import { Component } from '@angular/core';
import { IProduct,Productservice } from '../services/productservice';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})

export class Products {
  products: IProduct[] = [];
  categories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  constructor(private productService: Productservice) {}

  ngOnInit() {
    this.categories.forEach(category => {

      this.productService.getProducts(category).subscribe(data => {

        this.products.push(...data.products);


      });

    });
  }
  addToCart(product: IProduct) {
  this.productService.addToCart(product);
    alert('Product added to cart successfully!');

}
  }

