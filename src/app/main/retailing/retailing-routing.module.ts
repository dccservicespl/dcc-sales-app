import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeatListComponent } from './beat-list/beat-list.component';
import { OutletListComponent } from './outlet-list/outlet-list.component';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';
import { OutletDashboardComponent } from './outlet-dashboard/outlet-dashboard.component';

const routes: Routes = [
  {
    
    path: 'beat-list/:id',
    component: BeatListComponent,

  },
  {
    
    path: 'outlet-list',
    component: OutletListComponent,

  },
  {
    // retailing-dashboard
    path: '',
    component: RetailingDashboardComponent,

  },
  {
    path:'outlet-dashboard',
    component: OutletDashboardComponent

  }
 

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RetailingRoutingModule { }
