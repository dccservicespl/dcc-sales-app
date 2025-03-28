import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BeatChangeModule } from './beatchange.module';
import { BeatChangeRequestComponent } from './beat-change-request/beat-change-request.component';

const routes: Routes = [
  {
    path: '',
    component: BeatChangeRequestComponent
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BeatChangeRoutingModule { }
