import { Component } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { ModalController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-distributor-list',
  templateUrl: './distributor-list.component.html',
  styleUrls: ['./distributor-list.component.scss'],
})
export class DistributorListComponent   {
  routerState: any;

  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private modalControll : ModalController,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.routerState = this.route.getCurrentNavigation()?.extras.state;
    console.log('routerState-->> ', this.routerState);
  }
  

  loaded = false;
  beatList: any = [];
  userDetails: any;
  beatListArr = new Array(10);
  beatName: any;
  toastMsg: any;
  noDataFound=false;
  // gotoOutlet(){
  //   this.route.navigate(['main/retailing/outlet-list']);
  // }

  ionViewDidEnter() {
    this.callDistributorList()?.subscribe({});
  }

  callDistributorList() {
    // const soId = this.activateRoute.snapshot.params['id'];
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.retailingService.fetchDistributorDetails(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.beatList = res?.data;
          if(this.beatList?.length === 0)
            this.noDataFound =  true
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

  goToOrderPage(data:any){
    const payload = {
      outletdistance: this.routerState['outletdistance'],
      orderType: this.routerState['orderType'],
      distributorId: data?.distributorId?.id
    }
    const navigationExtras : NavigationExtras = {
      state : payload
    }

    this.route.navigate(['/main/retailing/order/add-order'], navigationExtras);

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
