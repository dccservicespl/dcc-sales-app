import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TourplanRoutingModule } from './tourplan-routing.module';
import { MyTourplanComponent } from './my-tourplan/my-tourplan.component';
import { ViewTourplanComponent } from './view-tourplan/view-tourplan.component';
import { CreateTourplanComponent } from './create-tourplan/create-tourplan.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [MyTourplanComponent,ViewTourplanComponent,CreateTourplanComponent],
  imports: [
    CommonModule,
    TourplanRoutingModule,
    IonicModule,
    FormsModule,

    
  ]
})
export class TourplanModule { }
