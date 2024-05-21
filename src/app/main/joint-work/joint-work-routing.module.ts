import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JointWorkWithComponent } from './joint-work-with/joint-work-with.component';
import { JointWorkStartEndComponent } from './joint-work-start-end/joint-work-start-end.component';
import { JointWorkReasonComponent } from './joint-work-reason/joint-work-reason.component';

const routes: Routes = [
  {
    path: '',
    component: JointWorkWithComponent
  },
  {
    path: 'jointWork-startEnd',
    component:JointWorkStartEndComponent
  },
  {
    path:'join-work-comment',
    component:JointWorkReasonComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JointWorkRoutingModule { }
