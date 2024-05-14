import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TimelineComponent } from './timeline/timeline.component';
import { TodaysActivityComponent } from './todays-activity/todays-activity.component';

const routes: Routes = [
  {
    path: 'timeline',
    component:TimelineComponent
  },
  {
    path: 'todaysActivity',
    component:TodaysActivityComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
