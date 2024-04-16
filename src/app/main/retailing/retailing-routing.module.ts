import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeatListComponent } from './beat-list/beat-list.component';
import { OutletListComponent } from './outlet-list/outlet-list.component';
import { RetailingDashboardComponent } from './retailing-dashboard/retailing-dashboard.component';

const routes: Routes = [
  {
    
    path: 'beat-list',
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

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RetailingRoutingModule { }
