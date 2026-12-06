import { Component } from '@angular/core';
import { IProduct, Productservice } from '../services/productservice';

@Component({
  selector: 'app-category',
  standalone: false,
  styleUrl: './category.css',
  templateUrl: './category.html',
})

export class Category {

  products: IProduct[] = [];

  categories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  selectedCategory = '';

  constructor(
    private productService: Productservice,
  ) {}

  getProducts(category: string) {

    this.selectedCategory = category;

    this.productService.getProducts(category).subscribe(data => {

      this.products = data.products;


    });
  }

}
