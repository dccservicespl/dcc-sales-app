import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrderComponent } from './add-order/add-order.component';
import { NoOrderResonComponent } from './no-order-reson/no-order-reson.component';

const routes: Routes = [
  {
    path: 'add-order',
    component: AddOrderComponent,
  },
  {
    path:'no-orderReson',
    component: NoOrderResonComponent,
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
