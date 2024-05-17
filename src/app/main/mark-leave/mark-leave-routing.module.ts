import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MarkLeaveComponent } from './mark-leave/mark-leave.component';

const routes: Routes = [
    {
      path: '',
      component:MarkLeaveComponent
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MarkLeaveRoutingModule { }
