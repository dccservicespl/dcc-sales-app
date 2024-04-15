import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { IonicModule } from '@ionic/angular';
import { MainPage } from './main.page';

@NgModule({
  declarations: [MainPage],
  imports: [
    CommonModule,
    MainRoutingModule,
    IonicModule
  ]
})
export class MainModule { }
