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
        path:'attendance', loadChildren:()=>import('./attendance/attendance.module').then(m=>m.AttendanceModule)
      },
      {
        path:'tourplan',loadChildren:()=>import('./tourplan/tourplan.module').then(m=>m.TourplanModule)
      },
      {
        path:'officialWork', loadChildren:()=>import('./official-work/official-work.module').then(m=>m.OfficialWorkModule)
      },
      {
        path:'users',loadChildren:()=>import('./users/users.module').then(m=>m.UsersModule)
      },
      {
        path:'markleave',loadChildren:()=>import('./mark-leave/mark-leave.module').then(m=>m.MarkLeaveModule)
      },
      {
        path:'joint-work',loadChildren:()=>import('./joint-work/joint-work.module').then(m=>m.JointWorkModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
