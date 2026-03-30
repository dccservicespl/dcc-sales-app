import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AlertController,
  LoadingController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { Observable, map, shareReplay, timer } from 'rxjs';
import { RetailingService } from '../../retailing/service/retailing.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent {
  greeting!: string;
  currDate!: Date;
  userDetails: any;
  planDetails: any;
  todaysTourPlan: any = null;
  soName: any;
  // new: any;

  constructor(
    private router: Router,
    private loadingControler: LoadingController,
    private datePipe: DatePipe,
    private retailingService: RetailingService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    // this.planDetails = JSON.parse(localStorage.getItem('tourPlanDtlId') || '');
  }

  ionViewDidEnter() {
    this.getGreeting();
    this.loadingControler
      .create({
        message: 'Please wait...',
        spinner: 'crescent',
        duration: 1000,
      })
      .then((loading) => {
        loading.present();
      });
    this.checkTodaysTourPlan()?.subscribe({
      next: () => {
        const storedPlan = localStorage.getItem('tourPlanDtlId');
        this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
        this.soName = this.userDetails.userName;
        console.log(this.soName);
        const tourPlanId = this.planDetails?.beatTypeMapiing?.beatId?.id;
        if (tourPlanId) {
          this.features[0].routing = `/main/retailing/outlet-list/${tourPlanId}`;
        } else {
          this.features[0].routing = `/main/retailing/outlet-list/00`;
        }

        this.features[0].queryParams = { from: 'retailing' };
      },
    });

    // /main/retailing/outlet-list/578
  }

  checkTodaysTourPlan() {
    console.log('Enter in tourplan save in local storage');
    const soId = this.userDetails?.userId;
    const currDate = this.datePipe.transform(new Date(), 'YYYY-MM-dd');
    console.log('soId--->', soId);
    console.log('currDate--->', currDate);

    const response$ = this.retailingService
      .fetchTourPlanDtlByDate(soId, currDate)
      ?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log('check tourplan ->', res?.data);
            this.todaysTourPlan = res?.data;

            const tourPlanDetails = {
              id: res?.data?.id,
              tourPlanActivityMstId: res?.data?.tourPlanActivityMstId,
              beatTypeMapiing: res?.data?.updateBeatTypeMapping,
              beatId: res?.data?.beatId,
              planDate: res?.data.planDate,
              joinWorkUserId: res?.data?.joinWorkUserId,
              userReason: res?.data?.userReason,
              planDetails: res?.data?.planDetails,
              updatedDetail: res?.data?.updateDetails,
            };
            localStorage.setItem(
              'tourPlanDtlId',
              JSON.stringify(tourPlanDetails)
            );
          } else {
            localStorage.setItem('tourPlanDtlId', JSON.stringify(''));
          }
        })
      );

    return response$;
  }
  navigateToRetailing() {
    this.router.navigate(['main/retailing/beat-list']);
  }

  // features: any[] = [
  //   {
  //     id: 1,
  //     name: 'Retailing',
  //     src: 'assets/images/retailing.png',
  //     page: '',
  //     // routing: '/main/retailing/beat-list',
  //     // routing: '',
  //     boxclass: 'color_box8',
  //   },
  //   {
  //     id: 2,
  //     name: 'Official Work',
  //     src: 'assets/images/Official-Work.png',
  //     page: '',
  //     routing: '/main/officialWork/officialWorkType',
  //     boxclass: 'color_box6',
  //   },
  //   {
  //     id: 3,
  //     name: 'Joint Work',
  //     src: 'assets/images/joint-work.png',
  //     page: '',
  //     routing: '/main/joint-work',
  //     boxclass: 'color_box5',
  //   },
  //   {
  //     id: 4,
  //     name: 'Mark Leave',
  //     src: 'assets/images/mark-leave.png',
  //     page: '',
  //     routing: '/main/markleave',
  //     boxclass: 'color_box4',
  //   },
  // ];


  features: any[] = [
    {
      id: 1,
      name: 'Retailing',
      src: 'assets/images/retailing.png',
      routing: '', // will be set dynamically
      queryParams: { from: 'retailing' },
      boxclass: 'color_box8',
    },
    {
      id: 2,
      name: 'Official Work',
      src: 'assets/images/Official-Work.png',
      routing: '/main/officialWork/officialWorkType',
      boxclass: 'color_box6',
    },
    {
      id: 3,
      name: 'Joint Work',
      src: 'assets/images/joint-work.png',
      routing: '/main/joint-work',
      queryParams: { from: 'jointWork' },
      boxclass: 'color_box5',
    },
    {
      id: 4,
      name: 'Mark Leave',
      src: 'assets/images/mark-leave.png',
      routing: '/main/markleave',
      boxclass: 'color_box4',
    },
  ];


  getGreeting(): void {
    this.currDate = new Date();
    const hours = this.currDate.getHours();

    if (hours < 12) {
      this.greeting = 'Good Morning!';
    } else if (hours < 18) {
      this.greeting = 'Good Afternoon!';
    } else {
      this.greeting = 'Good Evening!';
    }
  }

  private _time$: Observable<Date> = timer(0, 1000).pipe(
    map((tick) => new Date()),
    shareReplay(1)
  );

  get time() {
    return this._time$;
  }
}
