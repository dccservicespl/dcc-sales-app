import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';

@Component({
  selector: 'app-office-reason',
  templateUrl: './office-reason.component.html',
  styleUrls: ['./office-reason.component.scss'],
})
export class OfficeReasonComponent {

  officeReason: string = '';
  reasonId:any

  constructor( private route: Router,private outletDetailService: OutletDetailService,private toastController: ToastController,
    private activateRoute: ActivatedRoute,
  ) { }
  // this.outletDetailService.updateDataList(outlet);

  gotoStartEndPage(){
    this.reasonId = this.activateRoute.snapshot.params['id'];
    this.outletDetailService.updateDataList(this.officeReason);
    console.log("Office Reson",this.officeReason);
    this.route.navigate(['/main/officialWork/startEnd',this.reasonId])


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
