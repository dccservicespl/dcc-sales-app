import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { JointWorkRoutingModule } from './joint-work-routing.module';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { JointWorkStartEndComponent } from './joint-work-start-end/joint-work-start-end.component';
import { JointWorkWithComponent } from './joint-work-with/joint-work-with.component';
import { JointWorkReasonComponent } from './joint-work-reason/joint-work-reason.component';


@NgModule({
  declarations: [JointWorkStartEndComponent,JointWorkWithComponent,JointWorkReasonComponent],
  imports: [
    CommonModule,
    JointWorkRoutingModule,
    IonicModule, 
    FormsModule
  ]
})
export class JointWorkModule { }
