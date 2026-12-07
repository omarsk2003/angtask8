import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';
import { Products } from './products/products';
import { Productdetail } from './productdetail/productdetail';
import { Category } from './category/category';
import { Specialoffer } from './specialoffer/specialoffer';
import { Shoppingcart } from './shoppingcart/shoppingcart';
import { Navbar } from './navbar/navbar';
import { FormsModule } from '@angular/forms';
import { Orderconfirmation } from './orderconfirmation/orderconfirmation';
import { Productmanagement } from './productmanagement/productmanagement';
import { Updateproduct } from './updateproduct/updateproduct';
@NgModule({
  declarations: [
    App,
    Products,
    Productdetail,
    Category,
    Specialoffer,
    Shoppingcart,
    Navbar,
    Orderconfirmation,
    Productmanagement,
    Updateproduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
