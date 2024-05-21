import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficialWorkRoutingModule } from './official-work-routing.module';
import { OfficeReasonComponent } from './office-reason/office-reason.component';
import { OfficeWorkStartEndComponent } from './office-work-start-end/office-work-start-end.component';
import { OfficeWorkTypeComponent } from './office-work-type/office-work-type.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [OfficeReasonComponent,
    OfficeWorkStartEndComponent,
    OfficeWorkTypeComponent
  ],
  imports: [
    CommonModule,
    OfficialWorkRoutingModule,
    IonicModule, 
    FormsModule
  ]
})
export class OfficialWorkModule { 
  
}
