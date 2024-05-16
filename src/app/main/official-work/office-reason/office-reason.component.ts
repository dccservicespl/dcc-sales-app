import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';

@Component({
  selector: 'app-office-reason',
  templateUrl: './office-reason.component.html',
  styleUrls: ['./office-reason.component.scss'],
})
export class OfficeReasonComponent {

  officeReason: string = '';

  constructor( private route: Router,private outletDetailService: OutletDetailService,private toastController: ToastController) { }
  // this.outletDetailService.updateDataList(outlet);

  gotoStartEndPage(){
    this.outletDetailService.updateDataList(this.officeReason);
    console.log("Office Reson",this.officeReason);
    this.route.navigate(['/main/officialWork/startEnd'])


  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 2500,
      position: 'top',
    });

    await toast.present();
  }

  showToast(){
    this.presentToast('Please Enter Comment.');
  }



}
