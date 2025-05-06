import { BeatChangeModule } from './beat-change/beatchange.module';

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPage } from './main.page';
import { pendingRequestGuard } from '../auth/services/pending-request.guard';

const routes: Routes = [
  {
    path: '',
    component: MainPage,

    children: [
      {
        path: '',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
        path: 'retailing',
        loadChildren: () =>
          import('./retailing/retailing.module').then((m) => m.RetailingModule),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'attendance',
        loadChildren: () =>
          import('./attendance/attendance.module').then(
            (m) => m.AttendanceModule
          ),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'tourplan',
        loadChildren: () =>
          import('./tourplan/tourplan.module').then((m) => m.TourplanModule),
        // canActivate: [pendingRequestGuard]
      },
      {
        path: 'officialWork',
        loadChildren: () =>
          import('./official-work/official-work.module').then(
            (m) => m.OfficialWorkModule
          ),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./users/users.module').then((m) => m.UsersModule),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'markleave',
        loadChildren: () =>
          import('./mark-leave/mark-leave.module').then(
            (m) => m.MarkLeaveModule
          ),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'joint-work',
        loadChildren: () =>
          import('./joint-work/joint-work.module').then(
            (m) => m.JointWorkModule
          ),
        canActivate: [pendingRequestGuard],
      },
      {
        path: 'beat-change',
        loadChildren: () =>
          import('./beat-change/beatchange.module').then(
            (m) => m.BeatChangeModule
          ),
        canActivate: [pendingRequestGuard],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
