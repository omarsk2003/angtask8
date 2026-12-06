import { Component } from '@angular/core';
import { IProduct, Productservice } from '../services/productservice';
@Component({
  selector: 'app-specialoffer',
  standalone: false,
  styleUrl: './specialoffer.css',
  templateUrl: './specialoffer.html',
})
export class Specialoffer {

  products: IProduct[] = [];

  categories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  constructor(
    private productService: Productservice,
  ) {}

  ngOnInit() {

    this.categories.forEach(category => {

      this.productService.getProducts(category).subscribe(data => {

        this.products.push(
          ...data.products.filter(p => p.discountPercentage > 0)
        );


      });

    });

  }

  getDiscountedPrice(product: IProduct) {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }

}
