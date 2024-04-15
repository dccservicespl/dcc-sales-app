import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RetailingRoutingModule } from './retailing-routing.module';
import { IonicModule } from '@ionic/angular';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';
import { BeatListComponent } from './beat-list/beat-list.component';


@NgModule({
  declarations: [
    RetailingDashboardComponent,
    BeatListComponent
  ],
  imports: [
    CommonModule,
    RetailingRoutingModule,
    IonicModule
  ]
})
export class RetailingModule { }
