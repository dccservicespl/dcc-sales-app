import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TourplanRoutingModule } from './tourplan-routing.module';
import { MyTourplanComponent } from './my-tourplan/my-tourplan.component';
import { ViewTourplanComponent } from './view-tourplan/view-tourplan.component';
import { CreateTourplanComponent } from './create-tourplan/create-tourplan.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { EditTourplanComponent } from './edit-tourplan/edit-tourplan.component';
import { BeatBeatTypeMapComponent } from './beat-beat-type-map/beat-beat-type-map.component';
import { DraftTourPlanComponent } from './draft-tour-plan/draft-tour-plan.component';
import { ChangeBeatComponent } from './change-beat/change-beat.component';

@NgModule({
  declarations: [MyTourplanComponent,ViewTourplanComponent,CreateTourplanComponent, EditTourplanComponent,BeatBeatTypeMapComponent,
    DraftTourPlanComponent,ChangeBeatComponent
  ],
   schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    TourplanRoutingModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    CalendarModule,

  ]
})
export class TourplanModule { }
