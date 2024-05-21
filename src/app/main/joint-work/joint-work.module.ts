import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { JointWorkRoutingModule } from './joint-work-routing.module';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { JointWorkStartEndComponent } from './joint-work-start-end/joint-work-start-end.component';
import { JointWorkWithComponent } from './joint-work-with/joint-work-with.component';


@NgModule({
  declarations: [JointWorkStartEndComponent,JointWorkWithComponent],
  imports: [
    CommonModule,
    JointWorkRoutingModule,
    IonicModule, 
    FormsModule
  ]
})
export class JointWorkModule { }
