import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateOutletComponent } from './create-outlet/create-outlet.component';
import { OutletLocationComponent } from './outlet-location/outlet-location.component';
import { OutletImageComponent } from './outlet-image/outlet-image.component';
import { ReviewOutletComponent } from './review-outlet/review-outlet.component';

const routes: Routes = [
  {
    path: 'add-outlet',
    component: CreateOutletComponent,
  },
  {
    path: 'add-outlet/outlet-location',
    component: OutletLocationComponent,
  },
  {
    path: 'add-outlet/outlet-location/outlet-image',
    component: OutletImageComponent,
  },
  {
    path: 'add-outlet/outlet-location/outlet-image/review',
    component: ReviewOutletComponent,
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OutletRoutingModule { }
