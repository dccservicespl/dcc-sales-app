import { Component, OnInit } from '@angular/core';
import { JointWorkService } from '../service/jointwork.service';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, ModalController, ToastController } from '@ionic/angular';
import { map, catchError, throwError } from 'rxjs';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-joint-work-with',
  templateUrl: './joint-work-with.component.html',
  styleUrls: ['./joint-work-with.component.scss'],
})
export class JointWorkWithComponent implements OnInit {

  loaded = false;
  distributorList: any = [];
  userDetails: any;
  distributorListArr = new Array(10);
  userList: any = [];
  tourplanDetails: any
  jointWorkUserId: any
  joitWorkUserId: any = []
  noDataFound = false;

  constructor(
    private jointWorkService: JointWorkService,
    private route: Router,
    private activateRoute: ActivatedRoute,
    private modalControll: ModalController,
    private toastController: ToastController,
    private alertController: AlertController,
    private datePipe: DatePipe,
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.tourplanDetails = JSON.parse(localStorage.getItem('tourPlanDtlId') || '');

  }

  ngOnInit() {
    console.log();

  }

  ionViewDidEnter() {
    this.callUserList()?.subscribe({});
  }

  callUserList() {
    // const soId = this.activateRoute.snapshot.params['id'];
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.jointWorkService.fetchJointsWorkUserList(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log("userList-->", res?.data);
          this.jointWorkUserId = {
            id: res?.data[0]?.id,
            activityId: 5,
          }
          // localStorage.setItem('joitWorkUserId', res?.data[0]?.id)
          localStorage.setItem('jointWorkUserId', JSON.stringify(this.jointWorkUserId))
          this.userList = res?.data;
          if (this.userList?.length === 0)
            this.noDataFound = true
          this.loaded = true;
        } else {
          this.userList = [];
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

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'top',
    });

    await toast.present();
  }

  // goToBeatList() {
  //   console.log('Tour Plan Details--->', this.tourplanDetails);
  //   this.jointWorkUserId = JSON.parse(localStorage.getItem('jointWorkUserId') || '');
  //   console.log(this.jointWorkUserId);
  //   if (this.tourplanDetails.tourPlanActivityMstId.tourPlanActivityName === "Joint Working") {
  //     console.log("First if condition");
  //     console.log(this.tourplanDetails.joinWorkUserId.id);
  //     console.log(this.jointWorkUserId.id);
  //     if (this.tourplanDetails.joinWorkUserId.id === this.jointWorkUserId.id) {
  //       console.log("Inner if condition satisfied");
  //       this.route.navigate(['main/retailing/beat-list']);
  //     } else {
  //       this.alertController.create({
  //         message: 'Activity is not same as tour plan! Do you want to continue?',
  //         buttons: [
  //           {
  //             text: 'Cancel',
  //             handler: (data: any) => {
  //               console.log('Canceled', data);
  //             }
  //           },
  //           {
  //             text: 'Ok',
  //             handler: async (data: any) => {
  //               // this.call
  //               this.route.navigate(['main/joint-work/beat-list']);
  //             }
  //           }
  //         ]
  //       }).then((res: any) => {
  //         res.present();
  //       });

  //     }

  //   }
  //   else {
  //     this.alertController.create({
  //       message: 'Activity is not same as tour plan! Do you want to continue?',
  //       buttons: [
  //         {
  //           text: 'Cancel',
  //           handler: (data: any) => {
  //             console.log('Canceled', data);
  //           }
  //         },
  //         {
  //           text: 'Ok',
  //           handler: async (data: any) => {
  //             // this.call
  //             // this.route.navigate(['main/retailing/beat-list']);
  //             this.route.navigate(['main/joint-work/beat-list']);
  //           }
  //         }
  //       ]
  //     }).then((res: any) => {
  //       res.present();
  //     });
  //   }
  // }

  goToBeatList() {
    this.jointWorkUserId = JSON.parse(localStorage.getItem('jointWorkUserId') || '');

    if (this.tourplanDetails?.tourPlanActivityMstId?.tourPlanActivityName === "Joint Working") {

      if (this.tourplanDetails.joinWorkUserId.id === this.jointWorkUserId.id) {


        this.route.navigate(
          ['main/retailing/beat-list'],
          { queryParams: { from: 'retailing' } }
        );

      } else {

        this.alertController.create({
          message: 'Activity is not same as tour plan! Do you want to continue?',
          buttons: [
            { text: 'Cancel' },
            {
              text: 'Ok',
              handler: () => {
                this.route.navigate(
                  ['main/joint-work/beat-list'],
                  { queryParams: { from: 'jointWork' } }
                );
              }
            }
          ]
        }).then(res => res.present());

      }

    } else {

      this.alertController.create({
        message: 'Activity is not same as tour plan! Do you want to continue?',
        buttons: [
          { text: 'Cancel' },
          {
            text: 'Ok',
            handler: () => {
              this.route.navigate(
                ['main/joint-work/beat-list'],
                { queryParams: { from: 'jointWork' } }
              );
            }
          }
        ]
      }).then(res => res.present());
    }
  }

  ngOnDestroy() {
    localStorage.setItem('jointWorkUserId', JSON.stringify(null));
  }

}
