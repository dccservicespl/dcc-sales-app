import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JointWorkWithComponent } from './joint-work-with/joint-work-with.component';
import { JointWorkStartEndComponent } from './joint-work-start-end/joint-work-start-end.component';
import { JointWorkReasonComponent } from './joint-work-reason/joint-work-reason.component';
import { BeatListComponent } from '../retailing/beat-list/beat-list.component';
import { OutletListComponent } from '../retailing/outlet-list/outlet-list.component';
import { OutletDashboardComponent } from '../retailing/outlet-dashboard/outlet-dashboard.component';
import { DistributorListComponent } from '../retailing/distributor-list/distributor-list.component';
import { BeginVisitMapComponent } from '../retailing/begin-visit-map/begin-visit-map.component';

const routes: Routes = [
  {
    path: '',
    component: JointWorkWithComponent
  },
  {
    path: 'jointWork-startEnd',
    component: JointWorkStartEndComponent
  },
  {
    path: 'join-work-comment',
    component: JointWorkReasonComponent
  },
  {

    path: 'beat-list',
    component: BeatListComponent,

  },
  {

    path: 'outlet-list/:beatId',
    component: OutletListComponent,

  },
  {
    path: 'outlet-dashboard/:id',
    component: OutletDashboardComponent

  },
  {
    path: 'outlet-dashboard/begin-visit-map/:id',
    component: BeginVisitMapComponent

  },
  {
    path: 'distributor-list',
    component: DistributorListComponent

  },

  {
    path: 'order',
    loadChildren: () =>
      import('../retailing/order-module/order.module').then(m => m.OrderModuleModule)
  },
  {
    path: 'outlet',
    loadChildren: () =>
      import('../retailing/outlet-module/outlet.module').then(m => m.OutletModuleModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JointWorkRoutingModule { }
