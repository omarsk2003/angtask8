import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct, Productservice } from '../services/productservice';
import { Observable, tap } from 'rxjs';

@Component({
  selector: 'app-updateproduct',
  standalone: false,
  templateUrl: './updateproduct.html',
  styleUrl: './updateproduct.css'
})
export class Updateproduct {

  product$!: Observable<IProduct>;

  constructor(
    private productService: Productservice,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product$ = this.productService.getProductById(id);

  }

  updateProduct(product: IProduct) {

    this.product$ = this.productService
      .updateProduct(product.id, product)
      .pipe(
        tap(() => {
          alert('Product updated successfully!');
        })
      );

  }
}