import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { ModalController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-distributor-list',
  templateUrl: './distributor-list.component.html',
  styleUrls: ['./distributor-list.component.scss'],
})
export class DistributorListComponent   {

  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private modalControll : ModalController,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }
  

  loaded = false;
  beatList: any = [];
  userDetails: any;
  beatListArr = new Array(10);
  beatName: any;
  toastMsg: any;
  // gotoOutlet(){
  //   this.route.navigate(['main/retailing/outlet-list']);
  // }

  ionViewDidEnter() {
    this.callBeatList()?.subscribe({});
  }

  callBeatList() {
    // const soId = this.activateRoute.snapshot.params['id'];
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.retailingService.fetchBeatList(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.beatList = res?.data;
          this.loaded = true;
        } else {
          this.beatList = [];
          this.loaded = true;
        }
      }),
      catchError((err: any) => {
        console.log(err);
        this.loaded = false;
        return throwError(() => err);
      })
    );
    return response;
  }

  callAddBeat() {
    const payload = {
     beatName:this.beatName,
     user:this.userDetails?.userId,
     companyZone: this.userDetails?.zoneId
    };
  
    this.retailingService.addBeat(payload)?.subscribe({
      next: (res: any) => {
        if(res.status === 200){
          console.log('Beat added successfully:', res);
          this.presentToast(res.message);
          this.callBeatList()?.subscribe({});
          this.modalControll.dismiss();
          this.beatName = '';
        }else{
          console.error('Failed to add beat. Unexpected status:', res.status);
        }
      },
      error: (error: any) => {
        this.modalControll.dismiss();
        console.error(error); 
      }
    });
  }

  async presentToast(msg:any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'top',
    });
  
    await toast.present();
  }
}
