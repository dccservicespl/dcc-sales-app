import { Component, OnInit } from '@angular/core';
import { RetailingService } from '../../retailing/service/retailing.service';
import {
  AlertController,
  LoadingController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { Router } from '@angular/router';
import { catchError, map, throwError } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-beat-change-request',
  templateUrl: './beat-change-request.component.html',
  styleUrls: ['./beat-change-request.component.scss'],
})
export class BeatChangeRequestComponent {
  userDetails: any;
  planDetails: any;
  loaded = false;
  beatList: any = [];
  selectedBeat: any;
  extractedPlanDetail: string = '';
  beatForm!: FormGroup;
  currentDate = new Date().toISOString().split('T')[0];
  dataReqList: any = [];
  noDataFoundShow: boolean = false;
  isModalOpen = false;

  constructor(
    private retailingService: RetailingService,
    private fb: FormBuilder,
    private alertController: AlertController,
    private router: Router,
    private loadingController: LoadingController,
    private modalControll: ModalController,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.planDetails = JSON.parse(localStorage.getItem('tourPlanDtlId') || '');
    // this.extractedPlanDetail = this.planDetails.planDetails.split('-')[0].trim() || '';
    this.extractedPlanDetail = this.planDetails?.planDetails
      ? this.planDetails.planDetails.split('-')[0].trim()
      : '';
    this.beatForm = this.fb.group({
      planBeat: [
        {
          value: this.planDetails?.updatedDetail?.split('-')[0].trim(),
          disabled: true,
        },
      ],
      updatedBeat: ['', Validators.required],
      remarks: ['', Validators.required],
    });
  }
  ionViewDidEnter() {
    console.log('TOur plan Details-->', this.extractedPlanDetail);
    this.callBeatList()?.subscribe({});
    this.callChangeRequestList();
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
  // callChangeRequestList(){
  //   const soId = this.userDetails?.userId;
  //   this.loadingController.create({
  //     message: 'Loading...'
  //   }).then((loading:any) =>{
  //     loading.present();

  //     const response = this.retailingService.fetchBeactChangeReqList(soId)?.pipe(
  //       map((res: any) => {
  //         if (res.status === 200) {
  //           console.log(res?.data);
  //           this.dataReqList = res?.data;
  //           loading.dismiss();
  //         } else {
  //           this.dataReqList = [];
  //         }
  //       }),
  //       catchError((err: any) => {
  //         console.log(err);
  //         loading.dismiss();
  //         return throwError(() => err);
  //       })
  //     );
  //     return response;
  //   })
  // }
  callChangeRequestList() {
    const soId = this.userDetails?.userId;
    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();
        this.retailingService
          .fetchBeactChangeReqList(soId)
          ?.pipe(
            map((res: any) => {
              if (res.status === 200) {
                console.log(res?.data);
                this.dataReqList = res?.data;
              } else {
                this.dataReqList = [];
              }
              loading.dismiss(); // dismiss loader after api call complete
            }),
            catchError((err: any) => {
              console.log(err);
              this.noDataFoundShow = true;
              loading.dismiss(); // dismiss loader when get error
              return throwError(() => err);
            })
          )
          .subscribe();
      });
  }

  changeBeat() {
    if (this.beatForm.valid) {
      const payload = {
        soId: this.userDetails?.userId,
        remarks: this.beatForm.value.remarks,
        updatedBeat: {
          id: this.beatForm.value.updatedBeat,
        },
        currentDate: this.currentDate,
        tourPlanId: 23,
      };
      console.log('Change Beat Payload:', payload);
      this.retailingService
        .changeBeatReq(payload)
        ?.pipe(
          map((res: any) => {
            if (res.status === 200) {
              console.log('Beat changed req send successfully:', res?.data);
            } else {
              console.log('Failed to change beat req');
            }
            this.callChangeRequestList();
            this.modalControll.dismiss();
          }),
          catchError((err: any) => {
            console.error('API Error:', err);
            this.modalControll.dismiss();
            return throwError(() => err);
          })
        )
        .subscribe();
    } else {
      console.log('Form is invalid');
    }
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
            handler: async (data: any) => {
              this.router.navigate(['/main']);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }
  onIconClick(item: any) {
    console.log('Icon clicked for:', item);
  }
  //Remove plan beat from request beat drop down option
  get filteredBeatList() {
    const currentBeat = this.planDetails?.updatedDetail?.split('-')[0].trim();
    return this.beatList.filter((beat: any) => beat.beatName !== currentBeat);
  }

  async checkBeforeOpenModal() {
    const hasPending = this.dataReqList?.some(
      (item: { status: string }) => item.status === 'Approval Pending'
    );

    if (hasPending) {
      const toast = await this.toastController.create({
        message: 'A Beat Change Request is already pending approval.',
        duration: 3000,
        position: 'top',
        color: 'warning',
      });
      await toast.present();
      return;
    }

    this.isModalOpen = true;
  }
}
