import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TimelineComponent } from './timeline/timeline.component';
import { TodaysActivityComponent } from './todays-activity/todays-activity.component';
import { ShareOrderComponent } from './share-order/share-order.component';

const routes: Routes = [
  {
    path: 'timeline',
    component:TimelineComponent
  },
  {
    path: 'todaysActivity',
    component:TodaysActivityComponent
  },
  {
    path: 'shareOrder',
    component:ShareOrderComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
