import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MarkLeaveRoutingModule } from './mark-leave-routing.module';
import { MarkLeaveComponent } from './mark-leave/mark-leave.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [MarkLeaveComponent],
  imports: [
    CommonModule,
    MarkLeaveRoutingModule,
    IonicModule,FormsModule
  ]
})
export class MarkLeaveModule { }
