import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddAttendanceComponent } from './add-attendance/add-attendance.component';
import { AttendancePage } from './attendance.page';

const routes: Routes = [
  {
    path: 'add-attendance/:id',
    component: AddAttendanceComponent,

  },
  {
    path:':id/:outletName/:latitude/:longitude',
    component:AttendancePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AttendanceRoutingModule { }
