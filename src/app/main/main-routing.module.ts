import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPage } from './main.page';

const routes: Routes = [
  {
    path: '',
    component : MainPage,

    children:[
      {
        path:'', loadChildren:()=>import('./dashboard/dashboard.module').then(m=>m.DashboardModule)
      },
      {
        path:'retailing', loadChildren:()=>import('./retailing/retailing.module').then(m=>m.RetailingModule)
      },
      {
        path:'attendance/:id/:outletName', loadChildren:()=>import('./attendance/attendance.module').then(m=>m.AttendanceModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
