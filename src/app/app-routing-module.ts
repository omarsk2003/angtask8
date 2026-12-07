import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Category } from './category/category';
import {Products} from './products/products';
import { Productdetail } from './productdetail/productdetail';
import {Shoppingcart} from './shoppingcart/shoppingcart';
import {Specialoffer} from './specialoffer/specialoffer';
import { App } from './app';
import { Orderconfirmation } from './orderconfirmation/orderconfirmation';
import { Updateproduct } from './updateproduct/updateproduct';
import { Productmanagement } from './productmanagement/productmanagement';
const routes: Routes = [
  { path: 'category', component: Category },
  { path: 'product', component: Products },
  { path: 'product/:id', component: Productdetail },
  { path: 'shoppingcart', component: Shoppingcart },
  { path: 'specialoffers', component: Specialoffer },
  {path: '', component: App},
  { path: 'orderconfirmation', component: Orderconfirmation },
  { path: 'updateproduct/:id', component: Updateproduct },
  { path: 'productmanagement', component: Productmanagement }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]

})
export class AppRoutingModule { }
