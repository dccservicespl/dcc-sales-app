import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateOutletComponent } from './create-outlet/create-outlet.component';

const routes: Routes = [
  {
    path: 'add-outlet',
    component: CreateOutletComponent,
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OutletRoutingModule { }
