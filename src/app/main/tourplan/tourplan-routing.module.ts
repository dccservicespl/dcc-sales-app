import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateTourplanComponent } from './create-tourplan/create-tourplan.component';
import { ViewTourplanComponent } from './view-tourplan/view-tourplan.component';
import { MyTourplanComponent } from './my-tourplan/my-tourplan.component';
import { EditTourplanComponent } from './edit-tourplan/edit-tourplan.component';
import { BeatBeatTypeMapComponent } from './beat-beat-type-map/beat-beat-type-map.component';
import { DraftTourPlanComponent } from './draft-tour-plan/draft-tour-plan.component';
import { ChangeBeatComponent } from './change-beat/change-beat.component';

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
  },
  {
    path:'beat-beatType',
    component:BeatBeatTypeMapComponent
  },
  {
    path: 'my-tourplan-draft',
    component : DraftTourPlanComponent
  },
  {
    path:'change-beat',
    component:ChangeBeatComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TourplanRoutingModule { }
