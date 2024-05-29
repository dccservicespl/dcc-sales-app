import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddAttendanceComponent } from './add-attendance/add-attendance.component';
import { AttendancePage } from './attendance.page';
import { AttendanceMapComponent } from './attendance-map/attendance-map.component';

const routes: Routes = [
  {
    path: 'add-attendance/:id',
    component: AddAttendanceComponent,

  },
  {
    path:'',
    component:AttendanceMapComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AttendanceRoutingModule { }
