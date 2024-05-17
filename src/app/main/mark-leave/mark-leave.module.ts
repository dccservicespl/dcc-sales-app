import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MarkLeaveRoutingModule } from './mark-leave-routing.module';
import { MarkLeaveComponent } from './mark-leave/mark-leave.component';
import { IonicModule } from '@ionic/angular';


@NgModule({
  declarations: [MarkLeaveComponent],
  imports: [
    CommonModule,
    MarkLeaveRoutingModule,
    IonicModule
  ]
})
export class MarkLeaveModule { }
