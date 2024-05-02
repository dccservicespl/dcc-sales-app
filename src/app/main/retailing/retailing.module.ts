import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RetailingRoutingModule } from './retailing-routing.module';
import { IonicModule } from '@ionic/angular';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';
import { BeatListComponent } from './beat-list/beat-list.component';
import { OutletListComponent } from './outlet-list/outlet-list.component';
import { OutletDashboardComponent } from './outlet-dashboard/outlet-dashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DistributorListComponent } from './distributor-list/distributor-list.component';
import { BeginVisitMapComponent } from './begin-visit-map/begin-visit-map.component';
import { FilterPipe } from "../../filter.pipe";


@NgModule({
    declarations: [
        RetailingDashboardComponent,
        BeatListComponent,
        OutletListComponent,
        OutletDashboardComponent,
        DistributorListComponent,
        BeginVisitMapComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [
        CommonModule,
        RetailingRoutingModule,
        IonicModule,
        FormsModule,
        ReactiveFormsModule,
        FilterPipe
    ]
})
export class RetailingModule { }
