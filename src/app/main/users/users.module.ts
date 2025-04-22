import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing.module';
import { TimelineComponent } from './timeline/timeline.component';
import { TodaysActivityComponent } from './todays-activity/todays-activity.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ShareOrderComponent } from './share-order/share-order.component';


@NgModule({
  declarations: [TimelineComponent,TodaysActivityComponent,ShareOrderComponent],
  imports: [
    CommonModule,
    UsersRoutingModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class UsersModule { }
