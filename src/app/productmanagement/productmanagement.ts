import { Component } from '@angular/core';
import { IProduct, Productservice } from '../services/productservice';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-productmanagement',
  standalone: false,
  templateUrl: './productmanagement.html',
  styleUrl: './productmanagement.css'
})
export class Productmanagement {

  products$ = new BehaviorSubject<IProduct[]>([]);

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

        this.products$.next([
          ...this.products$.value,
          ...data.products
        ]);

      });

    });

  }

  deleteProduct(id: number) {

    if (confirm('Are you sure you want to delete this product?')) {

      this.productService.deleteProduct(id).subscribe(data => {

        this.products$.next(
          this.products$.value.filter(p => p.id !== id)
        );

        alert('Product deleted successfully!');

      });

    }

  }

}