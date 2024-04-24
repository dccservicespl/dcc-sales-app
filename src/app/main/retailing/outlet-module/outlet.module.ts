import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OutletRoutingModule } from './outlet-routing.module';
import { CreateOutletComponent } from './create-outlet/create-outlet.component';



@NgModule({
  declarations: [CreateOutletComponent],
  imports: [
    CommonModule,
    OutletRoutingModule
  ]
})
export class OutletModuleModule { }
