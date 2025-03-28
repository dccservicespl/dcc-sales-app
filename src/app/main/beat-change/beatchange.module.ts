
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BeatChangeRequestComponent } from './beat-change-request/beat-change-request.component';
import { BeatChangeRoutingModule } from './beatchange-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';


@NgModule({
  declarations: [BeatChangeRequestComponent],
  imports: [
    CommonModule,
    IonicModule,
    BeatChangeRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class BeatChangeModule { }
