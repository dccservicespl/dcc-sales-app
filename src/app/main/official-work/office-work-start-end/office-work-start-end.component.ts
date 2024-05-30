import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { timer } from 'rxjs';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';
import { OfficialWorkService } from '../service/official-work.service';
import { ToastController } from '@ionic/angular';

// import { BackgroundRunner } from '@capacitor/background-runner';

@Component({
  selector: 'app-office-work-start-end',
  templateUrl: './office-work-start-end.component.html',
  styleUrls: ['./office-work-start-end.component.scss'],
})
export class OfficeWorkStartEndComponent {
  reasonData: any;
  time: any;
  humnaReadable: any;
  ms: any = '0' + 0;
  sec: any = '0' + 0;
  min: any = '0' + 0;
  hr: any = '0' + 0;
  startTimer: any;
  running = false;
  stopwatchValue: string = '';
  startDateTime: any;
  endDateTime: any;
  soId!: number;
  userDetails: any;
  activityId: any;
  startTimePart:any
  tourPlanId:any;
  officeWorkDetail:any

  constructor(
    private outletDetailService: OutletDetailService,
    private officialWorkService : OfficialWorkService,
    private router: Router,
    private datePipe: DatePipe,
    private activateRoute: ActivatedRoute,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.activityId = parseInt(this.activateRoute.snapshot.params['id'], 10);
    const tourPlanIdString = localStorage.getItem('tourPlanDtlId');
    this.tourPlanId = tourPlanIdString ? JSON.parse(tourPlanIdString) : null;
    this.officeWorkDetail=JSON.parse(localStorage.getItem('officeWorkSubReason') || '');
  }

  // async testSave() {
  //   const result = await BackgroundRunner.dispatchEvent({
  //     label: 'com.dcc.osheasales.stopwatch',
  //     event: 'testStopwatch',
  //     details: {},
  //   });
  //   console.log('save testStopwatch result', result);
  // }

  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  ngOnInit() {
    this.outletDetailService.getDataList().subscribe((data) => {
      this.reasonData = data;
      console.log('Official Reasin start and end--->', this.reasonData);
    });
    this.start();
    this.startDateTime = new Date().toISOString()
    console.log('start Date :', this.startDateTime);
    console.log("user Id:",this.userDetails.userId);
    console.log("Activity Id",this.activityId);
    console.log("Tour Plan Details",this.tourPlanId);
    console.log("sub reason",this.officeWorkDetail.subReason);
    
    
    
    
  }

  start() {
    this.startTimer = setInterval(() => {
      this.ms++;
      this.ms = this.ms < 10 ? '0' + this.ms : this.ms;
      if (this.ms === 100) {
        this.sec++;
        this.sec = this.sec < 10 ? '0' + this.sec : this.sec;
        this.ms = '0' + 0;
      }
      if (this.sec === 60) {
        this.min++;
        this.min = this.min < 10 ? '0' + this.min : this.min;
        this.sec = '0' + 0;
      }
      if (this.min === 60) {
        this.hr++;
        this.hr = this.hr < 10 ? '0' + this.hr : this.hr;
        this.min = '0' + 0;
      }
      this.stopwatchValue = `${this.hr}:${this.min}:${this.sec}`;
    }, 10);
  }

  goToDashboard() {
    this.endDateTime = new Date().toISOString()
    console.log('End Date time', this.endDateTime);

    const payload: any = {
      activityDate: this.startDateTime,
      startTimeDate: this.startDateTime,
      endTimeDate: this.endDateTime,
      soId: {
        id: this.userDetails.userId,
      },
      dailyActivityId: {
        id: this.activityId,
      },
      userRemarks:this.reasonData,
      systemRemarks:this.officeWorkDetail.subReason
    };
    if(this.tourPlanId) {
      payload.tourPlanDtlId = {
        id: this.tourPlanId.id,
      }
      // if(this.tourPlanId.tourPlanActivityMstId.tourPlanActivityName === this.officeWorkDetail.subReason){
      //     payload.systemRemarks = this.tourPlanId.tourPlanActivityMstId.tourPlanActivityName
      // }else {
      //   payload.systemRemarks = this.officeWorkDetail.subReason
      // }
      
    }
    // else{
    //   payload.systemRemarks = this.officeWorkDetail.subReason
    // }
    

    console.log("check Payload---->",payload);
    

    this.officialWorkService.saveOfficialActivity(payload)?.subscribe({
      next: (data:any) => {
        if(data.status === 200){
          console.log("Activity Add successfully", data);
          clearInterval(this.startTimer);
    // Reset stopwatch values
        this.ms = '0' + 0;
        this.sec = '0' + 0;
        this.min = '0' + 0;
        this.hr = '0' + 0;
        this.showToast();
        this.router.navigate(['/main']);
        }else{
          console.error("Faild to add activity", data.status)
        }
      },
      error: (err:any) => {
        console.log(err);
        
      }
    })
    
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
    this.presentToast('Your Office Work Submitted Successfully.');
  }
}
