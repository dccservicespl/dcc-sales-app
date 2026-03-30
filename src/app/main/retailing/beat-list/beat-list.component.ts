import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { AlertController, ModalController, Platform, ToastController } from '@ionic/angular';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-beat-list',
  templateUrl: './beat-list.component.html',
  styleUrls: ['./beat-list.component.scss'],
  providers: [DatePipe]
})
export class BeatListComponent {
  fromModule: string | null = null;
  basePath: string = '';
  todaysTourPlan: any;
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private modalControll: ModalController,
    private toastController: ToastController,
    private datePipe: DatePipe,
    private router: Router,
    private alertController: AlertController,
    private platform: Platform
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.checkTodaysTourPlan()?.subscribe({});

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
  beatName: string = '';
  toastMsg: any;
  searchText: any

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
        console.log("check res:", res);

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
        if (error.status === 406) {
          this.presentToast(error.error.message);
          this.beatName = '';
        }

      },
    });
  }

  goToOutletsPage(beatId: any, beatName: any) {
    localStorage.setItem('beatId', beatId);
    const beat = {
      id: beatId,
      name: beatName,
    };
    localStorage.setItem('beat', JSON.stringify(beat));

    if (this.todaysTourPlan?.beatId != null) {
      if (beatId !== this.todaysTourPlan?.beatId?.id) {
        this.alertController.create({
          message: 'Selected beat is not same as tour plan! Do you want to continue?',
          buttons: [
            {
              text: 'Cancel',
              handler: (data: any) => {
                console.log('Canceled', data);
              }
            },
            {
              text: 'Ok',
              handler: async (data: any) => {
                // this.call
                // this.router.navigate(['/main/joint-work/outlet-list', beatId])
                this.route.navigate(
                  [`${this.basePath}/outlet-list`, beatId],
                  { queryParams: { from: this.fromModule } }
                );
              }
            }
          ]
        }).then((res: any) => {
          res.present();
        });
      } else {
        // this.router.navigate(['/main/joint-work/outlet-list', beatId])
        this.route.navigate(
          [`${this.basePath}/outlet-list`, beatId],
          { queryParams: { from: this.fromModule } }
        );
      }
    } else {
      // this.router.navigate(['/main/joint-work/outlet-list', beatId])
      this.route.navigate(
        [`${this.basePath}/outlet-list`, beatId],
        { queryParams: { from: this.fromModule } }
      );

    }





  }

  checkTodaysTourPlan() {
    const soId = this.userDetails?.userId;
    const currDate = this.datePipe.transform(new Date(), 'YYYY-MM-dd');

    const response$ = this.retailingService.fetchTourPlanDtlByDate(soId, currDate)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.todaysTourPlan = res?.data;
          localStorage.setItem('tourPlanDtlId', res?.data?.id)
        }
      })
    )

    return response$;
  }

  async goToBackPage() {
    this.alertController.create({
      // header: 'Store Check-Out',
      // subHeader: 'Enter information requested',
      message: 'Are you sure you want to Exit?',
      buttons: [
        {
          text: 'Cancel',
          handler: (data: any) => {
            console.log('Canceled', data);
          }
        },
        {
          text: 'Ok',
          handler: async (data: any) => {
            // this.saveActivity();
            this.router.navigate(['/main'])
          }
        }
      ]
    }).then((res: any) => {
      res.present();
    });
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
