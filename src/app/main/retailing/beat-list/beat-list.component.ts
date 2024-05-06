import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { ModalController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-beat-list',
  templateUrl: './beat-list.component.html',
  styleUrls: ['./beat-list.component.scss'],
})
export class BeatListComponent {
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private modalControll: ModalController,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  loaded = false;
  beatList: any = [];
  userDetails: any;
  beatListArr = new Array(10);
  beatName: string = '';
  toastMsg: any;
  searchText:any
  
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
        }
      }),
      catchError((err: any) => {
        console.log(err);
        this.loaded = true;
        return throwError(() => err);
      })
    );
    return response;
  }

  callAddBeat() {
    // if (this.beatName.trim() === '') {
    //   this.modalControll.dismiss();
    //   this.presentToast('Please enter a beat name.');
    //   return; 
    // }
    const payload = {
      beatName: this.beatName,
      user: this.userDetails?.userId,
      companyZone: this.userDetails?.zoneId,
    };

    this.retailingService.addBeat(payload)?.subscribe({
      next: (res: any) => {
        console.log("check res:",res);
        
        if (res.status === 200) {
          console.log('Beat added successfully:', res);
          this.presentToast(res.message);
        } else {
          console.error('Failed to add beat. Unexpected status:', res.status);
        }
        this.callBeatList()?.subscribe({});
        this.modalControll.dismiss();
        this.beatName = '';
      },
      error: (error: any) => {
        this.modalControll.dismiss();
        console.error(error);
        if(error.status === 406){
          this.presentToast(error.error.message);
          this.beatName = '';
        }
        
      },
    });
  }

  goToOutletsPage(beatId:any,beatName:any){

    localStorage.setItem('beatId', beatId);
    // localStorage.setItem('beatName',beatName);

    const beat = {
      id: beatId,
      name: beatName,
    };
    localStorage.setItem('beat', JSON.stringify(beat));

    this.route.navigate(['/main/retailing/outlet-list/', beatId]);
  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 2500,
      position: 'top',
    });

    await toast.present();
  }
}
