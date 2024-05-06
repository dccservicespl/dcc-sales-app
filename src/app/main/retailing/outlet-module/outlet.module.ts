import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OutletRoutingModule } from './outlet-routing.module';
import { CreateOutletComponent } from './create-outlet/create-outlet.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OutletLocationComponent } from './outlet-location/outlet-location.component';
import { OutletImageComponent } from './outlet-image/outlet-image.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReviewOutletComponent } from './review-outlet/review-outlet.component';



@NgModule({
  declarations: [CreateOutletComponent, OutletLocationComponent, OutletImageComponent, ReviewOutletComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    OutletRoutingModule,
    SharedModule
  ]
})
export class OutletModuleModule { }
