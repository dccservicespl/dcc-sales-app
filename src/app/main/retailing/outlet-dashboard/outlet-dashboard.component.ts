import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import {
  AlertController,
  AnimationController,
  LoadingController,
  Platform,
} from '@ionic/angular';
import { map } from 'rxjs';
import { RetailingService } from '../service/retailing.service';
import { DatePipe } from '@angular/common';
import { HttpService } from 'src/app/shared/service/http.service';

@Component({
  selector: 'app-outlet-dashboard',
  templateUrl: './outlet-dashboard.component.html',
  styleUrls: ['./outlet-dashboard.component.scss'],
  providers: [DatePipe],
})
export class OutletDashboardComponent {
  fromModule: string | null = null;
  basePath: string = '';
  attendance: any;
  outlet: any;
  beatId: any;
  userDetails: any;
  attendanceButton: boolean = true;
  outletDtl: any;
  totalOfLastFiveOrders = 0;
  outletImglink: any;
  outletImg: any = '';
  planDetails: any;
  constructor(
    private route: Router,
    private activatedRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private loadingController: LoadingController,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private animationCtrl: AnimationController,
    private platform: Platform,
    private httpService: HttpService
  ) {
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');
    // this.beatId = JSON.parse(localStorage.getItem('beatId') || '');
    // this.beatId = this.activatedRoute.snapshot.params['beatId'];
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    // this.beatId = this.planDetails?.beatTypeMapiing?.beatId?.id;
    this.beatId = this.outlet.beat;
    this.hardWareBackPress();
    localStorage.setItem('startTimeStamp', '');

    this.fromModule = this.activatedRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }
  }

  ionViewDidEnter() {
    // this.outletImglink = this.outlet?.outletImageLink
    // console.log("Img url",this.outletImglink);

    this.attendance = JSON.parse(localStorage?.getItem('attendance') || 'null');
    console.log(this.attendance);

    // return
    this.callOutletDetails().subscribe({});
    if (this.attendance !== null) {
      this.checkTodaysAttendance(this.attendance);
    }

    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();
        console.log();
        // const outletActivity = JSON.parse(localStorage?.getItem('outletActivity') || '');
        // if(outletActivity === ''){
        //   // this.saveLogAndActivity();
        // }
        loading.dismiss();
      });
  }
  checkTodaysAttendance(data: any) {
    if (data?.date === this.datePipe.transform(new Date(), 'YYYY-MM-dd')) {
      this.attendanceButton = false;
    } else {
      this.attendanceButton = true;
    }
  }
  saveLogAndActivity() {
    const payload = {
      activityDate: new Date().toISOString(),
      startTimeDate: new Date().toISOString(),
      soId: {
        id: this.userDetails?.userId,
      },
      dailyActivityId: {
        id: 1,
      },
      tourPlanDtlId: {
        id: JSON.parse(localStorage.getItem('tourPlanDtlId') || ''),
      },
      beatId: this.beatId,
      outletId: +this.activatedRoute.snapshot.params['id'],
    };
    console.log('payload-->> ', payload);

    if (payload) {
      this.retailingService.saveSoActivity(payload).subscribe((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          // localStorage.setItem('outletActivity',JSON.stringify(res?.data));
        }
      }),
        (err: any) => {
          console.log(err);
        };
    }
  }

  callOutletDetails() {
    const payload = {
      soId: this.userDetails?.userId,
      outletId: this.activatedRoute.snapshot.params['id'],
      beatId: this.outlet.beat,
      monYr: this.getCurrentMonYr(),
    };
    const response$ = this.retailingService.fetchOutletDetails(payload)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.outletDtl = res?.data;
          // console.log(this.outlet?.outlet_image.split('outlet\\')[1]);

          this.outletImg =
            this.httpService.baseUrl +
            `/master/showMedia?imageName=${res?.data?.outlet_image.split('outlet/')[1]
            }&formType=OUTLET`;

          if (res?.data?.last_5_orders?.length > 0) {
            this.totalOfLastFiveOrders = res?.data?.last_5_orders
              .map((a: any) => +a?.totalAmountOfItem)
              .reduce(function (a: any, b: any) {
                return a + b;
              });
          }
        }
      })
    );

    return response$;
  }
  getCurrentMonYr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0'); // Ensure two digits
    return `${year}-${month}`;
  }

  gotoAttendance() {
    this.route.navigate(['/main/attendance']);
  }

  gotoBeginVisitmap() {
    // this.route.navigate([
    //   '/main/joint-work/outlet-dashboard/begin-visit-map',
    //   this.outlet.id,
    // ]);
    this.route.navigate([
      `${this.basePath}/outlet-dashboard/begin-visit-map`,
      this.outlet.id,
    ]);
  }
  goToOutletList() {
    // this.route.navigate(['/main/joint-work/outlet-list', this.beatId]);
    this.route.navigate([`${this.basePath}/outlet-list`, this.beatId]);
  }

  hardWareBackPress() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
      // processNextHandler();
    });
  }

  goToBackPage() {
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
            handler: () => {
              // localStorage.setItem('outletActivity',JSON.stringify(""));
              // this.route.navigate(['/main/joint-work/outlet-list', this.beatId]);
              this.route.navigate([
                `${this.basePath}/outlet-list`,
                this.beatId
              ]);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }

  enterAnimation = (baseEl: HTMLElement) => {
    const root: any = baseEl.shadowRoot;

    const backdropAnimation = this.animationCtrl
      .create()
      .addElement(root.querySelector('ion-backdrop')!)
      .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

    const wrapperAnimation = this.animationCtrl
      .create()
      .addElement(root.querySelector('.modal-wrapper')!)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'scale(0)' },
        { offset: 1, opacity: '0.99', transform: 'scale(1)' },
      ]);

    return this.animationCtrl
      .create()
      .addElement(baseEl)
      .easing('ease-out')
      .duration(500)
      .addAnimation([backdropAnimation, wrapperAnimation]);
  };

  leaveAnimation = (baseEl: HTMLElement) => {
    return this.enterAnimation(baseEl).direction('reverse');
  };

  byCallOrder() {
    // [routerLink]="['/main/retailing/outlet-dashboard/distributor-list']"
    localStorage.setItem(
      'startTimeStamp',
      JSON.stringify(new Date().toISOString())
    );
    const payload = {
      outletdistance: '',
      orderType: 'Phone Call',
    };

    // const navigationExtras: NavigationExtras = {
    //   state: payload,
    // };

    const navigationExtras: NavigationExtras = {
      state: payload,
      queryParams: {
        from: this.fromModule
      }
    };

    console.log('Payload-->> ', navigationExtras);

    // setTimeout(() => {
    // this.route.navigate(['/main/joint-work/distributor-list'], navigationExtras);

    // this.route.navigate(
    //   ['/main/joint-work/distributor-list'],
    //   navigationExtras
    // );
    this.route.navigate(
      [`${this.basePath}/distributor-list`],
      navigationExtras
    );
  }

  getImgUri() {
    console.log(this.outlet?.outlet_image);

    // return this.httpService.baseUrl + `/master/showMedia?imageName=${this.outlet?.outlet_image.split('outlet\\')[0]}&formType=OUTLET`;
  }
}
