import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateTourplanComponent } from './create-tourplan/create-tourplan.component';
import { ViewTourplanComponent } from './view-tourplan/view-tourplan.component';
import { MyTourplanComponent } from './my-tourplan/my-tourplan.component';
import { EditTourplanComponent } from './edit-tourplan/edit-tourplan.component';

const routes: Routes = [
  {
    path: 'create-tourplan',
    component: CreateTourplanComponent
  },
  {
    path: 'edit-tourplan/:id',
    component: EditTourplanComponent
  },
  {
    path: 'view-tourplan',
    component:ViewTourplanComponent
  },
  {
    path: 'my-tourplan',
    component : MyTourplanComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TourplanRoutingModule { }
