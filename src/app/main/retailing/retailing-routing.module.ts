import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeatListComponent } from './beat-list/beat-list.component';
import { OutletListComponent } from './outlet-list/outlet-list.component';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';
import { OutletDashboardComponent } from './outlet-dashboard/outlet-dashboard.component';
import { DistributorListComponent } from './distributor-list/distributor-list.component';
import { BeginVisitMapComponent } from './begin-visit-map/begin-visit-map.component';

const routes: Routes = [
  {
    
    path: 'beat-list',
    component: BeatListComponent,

  },
  {
    
    path: 'outlet-list/:beatId/:beatName',
    component: OutletListComponent,

  },
  {
    // retailing-dashboard
    path: '',
    component: RetailingDashboardComponent,

  },
  {
    path:'outlet-dashboard/:id/:outletName/:latitude/:longitude',
    component: OutletDashboardComponent

  },
  {
    path:'outlet-dashboard/distributor-list',
    component: DistributorListComponent

  },
  {
    path:'outlet-dashboard/begin-visit-map/:id/:outletName/:latitude/:longitude',
    component: BeginVisitMapComponent

  },
  {
    path: 'order',
    loadChildren:()=>import('./order-module/order.module').then(m=>m.OrderModuleModule)
  },
  {
    path: 'outlet',
    loadChildren:()=>import('./outlet-module/outlet.module').then(m=>m.OutletModuleModule)
  }

 

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RetailingRoutingModule { }
