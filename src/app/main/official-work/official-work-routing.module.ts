import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OfficeWorkTypeComponent } from './office-work-type/office-work-type.component';
import { OfficeReasonComponent } from './office-reason/office-reason.component';
import { OfficeWorkStartEndComponent } from './office-work-start-end/office-work-start-end.component';

const routes: Routes = [
  {
    path: 'officialWorkType',
    component:OfficeWorkTypeComponent
  },
  {
    path: 'officeReason/:id',
    component:OfficeReasonComponent
  },
  {
    path: 'startEnd/:id',
    component:OfficeWorkStartEndComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficialWorkRoutingModule { }
