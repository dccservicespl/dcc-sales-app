import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RetailingRoutingModule } from './retailing-routing.module';
import { IonicModule } from '@ionic/angular';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';
import { BeatListComponent } from './beat-list/beat-list.component';
import { OutletListComponent } from './outlet-list/outlet-list.component';
import { OutletDashboardComponent } from './outlet-dashboard/outlet-dashboard.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RetailingDashboardComponent,
    BeatListComponent,
    OutletListComponent,
    OutletDashboardComponent
  ],
  imports: [
    CommonModule,
    RetailingRoutingModule,
    IonicModule,
    FormsModule
  ]
})
export class RetailingModule { }
