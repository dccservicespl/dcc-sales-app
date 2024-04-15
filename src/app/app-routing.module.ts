import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { MainModule } from './main/main.module';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./auth/auth.module').then( m => m.AuthModule)
  },
  {
    path: 'main', 
    loadChildren: () => import('./main/main.module').then( m => m.MainModule)
    
    // loadChildren : () => import('./main/main.module').then( m => m.MainModule)

    // children:[
    //   {
    //     path: 'dashboard',
    //     loadChildren:()=>import("./main/dashboard/dashboard.module").then(m=>m.DashboardModule)
    //   }
    // ]
  },
  {
    path: 'retailing',
    loadChildren: () => import('./main/retailing/retailing.module').then( m => m.RetailingModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
