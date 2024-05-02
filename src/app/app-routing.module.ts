import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { MainModule } from './main/main.module';
import { loginGuard } from './auth/services/login.guard';
import { authGuard } from './auth/services/auth.guard';

const routes: Routes = [
  {
    path: '',
    canActivate:[loginGuard],
    loadChildren: () => import('./auth/auth.module').then( m => m.AuthModule),
    pathMatch: 'full'
  },
  {
    path: 'main', 
    canActivate:[authGuard],
    loadChildren: () => import('./main/main.module').then( m => m.MainModule)
    
    // loadChildren : () => import('./main/main.module').then( m => m.MainModule)

    // children:[
    //   {
    //     path: 'dashboard',
    //     loadChildren:()=>import("./main/dashboard/dashboard.module").then(m=>m.DashboardModule)
    //   }
    // ]
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
