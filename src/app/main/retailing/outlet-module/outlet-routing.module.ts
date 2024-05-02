import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateOutletComponent } from './create-outlet/create-outlet.component';
import { OutletLocationComponent } from './outlet-location/outlet-location.component';
import { OutletImageComponent } from './outlet-image/outlet-image.component';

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
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OutletRoutingModule { }
