import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AttendanceRoutingModule } from './attendance-routing.module';
import { AddAttendanceComponent } from './add-attendance/add-attendance.component';
import { IonicModule } from '@ionic/angular';
import { AttendancePage } from './attendance.page';
import { AttendanceMapComponent } from './attendance-map/attendance-map.component';


@NgModule({
  declarations: [
    AddAttendanceComponent,AttendancePage, AttendanceMapComponent
  ],
  imports: [
    CommonModule,
    AttendanceRoutingModule,
    IonicModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AttendanceModule { }
