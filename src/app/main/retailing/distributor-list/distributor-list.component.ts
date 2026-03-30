import { Component } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import {
  AlertController,
  ModalController,
  Platform,
  ToastController,
} from '@ionic/angular';

@Component({
  selector: 'app-distributor-list',
  templateUrl: './distributor-list.component.html',
  styleUrls: ['./distributor-list.component.scss'],
})
export class DistributorListComponent {
  fromModule: string | null = null;
  basePath: string = '';
  routerState: any;
  outlet: any;
  planDetails: any;
  beatId: any;

  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private router: Router,
    private modalControll: ModalController,
    private toastController: ToastController,
    private alertController: AlertController,
    private platform: Platform
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '{}');
    this.routerState = this.route.getCurrentNavigation()?.extras.state;
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '{}');
    console.log('routerState-->> ', this.routerState);
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    this.beatId = this.planDetails?.beatTypeMapiing?.beatId?.id;

    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });

    this.fromModule = this.activateRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }
  }

  loaded = false;
  beatList: any = [];
  userDetails: any;
  beatListArr = new Array(10);
  beatName: any;
  toastMsg: any;
  noDataFound = false;
  // gotoOutlet(){
  //   this.route.navigate(['main/retailing/outlet-list']);
  // }

  ionViewDidEnter() {
    this.callDistributorList()?.subscribe({});
  }

  async goToBackPage() {
    this.alertController
      .create({
        // header: 'Store Check-Out',
        // subHeader: 'Enter information requested',
        message: 'Are you sure you want to Exit?',
        buttons: [
          {
            text: 'Cancel',
            handler: (data: any) => {
              console.log('Canceled', data);
            },
          },
          {
            text: 'Ok',
            handler: async (data: any) => {
              this.saveActivity();
              // this.router.navigate([
              //   '/main/joint-work/outlet-dashboard',
              //   this.outlet?.id,
              // ]);

              this.router.navigate([
                `${this.basePath}/outlet-dashboard`,
                this.outlet?.id,
              ]);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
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
          if (this.beatList?.length === 0) this.noDataFound = true;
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

  // goToOrderPage(data: any) {
  //   const payload = {
  //     outletdistance: this.routerState['outletdistance'],
  //     orderType: this.routerState['orderType'],
  //     distributorId: data?.distributorId?.id,
  //   };
  //   const navigationExtras: NavigationExtras = {
  //     state: payload,
  //   };

  //   this.route.navigate(['/main/retailing/order/add-order'], navigationExtras);
  // }

  // goToOrderPage(data: any) {

  //   const outletDistance = this.routerState?.outletdistance;
  //   const orderType = this.routerState?.orderType;

  //   const payload = {
  //     outletdistance: outletDistance,
  //     orderType: orderType,
  //     distributorId: data?.distributorId?.id,
  //   };

  //   const navigationExtras: NavigationExtras = {
  //     state: payload,
  //   };

  //   // this.route.navigate(['/main/joint-work/order/add-order'], navigationExtras);
  //   this.route.navigate(
  //     [`${this.basePath}/order/add-order`],
  //     navigationExtras
  //   );
  // }

  goToOrderPage(data: any) {
    const payload = {
      outletdistance: this.routerState?.outletdistance,
      orderType: this.routerState?.orderType,
      distributorId: data?.distributorId?.id,
    };

    const navigationExtras: NavigationExtras = {
      state: payload,
      queryParams: { from: this.fromModule }
    };

    this.route.navigate(
      [`${this.basePath}/order/add-order`],
      navigationExtras
    );
  }

  startTimeActivity =
    JSON.parse(localStorage.getItem('startTimeStamp') || 'null') || new Date();
  // JSON.parse(localStorage.getItem('startTimeStamp') || '');
  outlet1 = JSON.parse(localStorage.getItem('outlet') || '');

  saveActivity() {
    const tourPlanDtlId: any = localStorage.getItem('tourPlanDtlId');

    const payloadFinal = {
      systemRemarks:
        'Distance from outlet is: ' + this.routerState['outletdistance'] + ' m',
      activityDate: new Date(),
      startTimeDate: this.startTimeActivity,
      endTimeDate: new Date().toISOString(),
      dailyActivityId: { id: 2 },
      // soBeatTypeMapping : {
      //   id: +tourPlanDtlId,
      // },
      tourPlanDtlId:
        tourPlanDtlId !== '' || tourPlanDtlId !== null
          ? { id: +tourPlanDtlId }
          : null,

      soId: {
        id: this.userDetails?.userId,
      },
      beatId: this.beatId,
      outletId: this.outlet1?.id,
    };
    // }
    console.log('payload', payloadFinal);

    // payload.dailyActivityId = {"id": this.routerState['orderType'] === 'Physical Visit' ? 1 : 7}
    // return
    if (payloadFinal) {
      this.retailingService
        .saveSoActivity(payloadFinal)
        .subscribe((res: any) => {
          if (res.status === 200) {
            console.log(res?.data);
            localStorage.setItem('outletActivity', '');
            localStorage.removeItem('startTimeStamp');
            // this.presentToast(
            //   `Your order entry saved successfully.`
            // );
            // this.grandTotal = 0;
            // this.totalQuantity = 0;
            // this.productForm.reset();
            // this.router.navigate([`main/retailing/outlet-dashboard/${this.outlet1.id}`])
          }
        }),
        (err: any) => {
          console.log(err);
        };
    }
  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'top',
    });

    await toast.present();
  }
}
