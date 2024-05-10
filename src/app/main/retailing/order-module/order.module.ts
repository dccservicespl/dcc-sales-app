import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddOrderComponent } from './add-order/add-order.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OrderRoutingModule } from './order-routing.module';
import { NoOrderResonComponent } from './no-order-reson/no-order-reson.component';



@NgModule({
  declarations: [AddOrderComponent,NoOrderResonComponent],
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    OrderRoutingModule
  ]
})
export class OrderModuleModule { }
