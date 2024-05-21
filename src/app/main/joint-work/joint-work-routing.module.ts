import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JointWorkWithComponent } from './joint-work-with/joint-work-with.component';
import { JointWorkStartEndComponent } from './joint-work-start-end/joint-work-start-end.component';

const routes: Routes = [
  {
    path: '',
    component: JointWorkWithComponent
  },
  {
    path: 'jointWork-startEnd',
    component:JointWorkStartEndComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JointWorkRoutingModule { }
