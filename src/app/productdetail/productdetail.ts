import { Component } from '@angular/core';
import { IProduct,Productservice } from '../services/productservice';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-productdetail',
  standalone: false,
  styleUrl: './productdetail.css',
  templateUrl: './productdetail.html',
})
export class Productdetail {


  product: IProduct | null = null;

  constructor(
    private productService: Productservice,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProductById(id).subscribe(data => {

      this.product = data;


    });
  }
  getDiscountedPrice(price: number, discount: number) {
  return price - (price * discount / 100);
}
}
