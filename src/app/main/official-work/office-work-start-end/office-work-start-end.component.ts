import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { timer } from 'rxjs';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';
import { OfficialWorkService } from '../service/official-work.service';
import { ToastController } from '@ionic/angular';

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
  beatId: number;
  soId!: number;
  userDetails: any;
  activityId: any;
  startTimePart:any

  constructor(
    private outletDetailService: OutletDetailService,
    private officialWorkService : OfficialWorkService,
    private router: Router,
    private datePipe: DatePipe,
    private activateRoute: ActivatedRoute,
    private toastController: ToastController
  ) {
    this.beatId = JSON.parse(localStorage.getItem('beatId') || '');
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.activityId = parseInt(this.activateRoute.snapshot.params['id'], 10);
  }

  ngOnInit() {
    this.outletDetailService.getDataList().subscribe((data) => {
      this.reasonData = data;
      console.log('Official Reasin start and end--->', this.reasonData);
    });
    this.start();
    this.startDateTime = new Date().toISOString()


    this.startTimePart = this.startDateTime.split('T')[1].split('.')[0];

    console.log('start Date :', this.startDateTime);
    console.log('Beat Id :', this.beatId);
    console.log("user Id:",this.userDetails.userId);
    console.log("Activity Id",this.activityId);
    
    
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

  goToNextPage() {
    this.endDateTime = new Date().toISOString()
      
    const endTimePart = this.endDateTime.split('T')[1].split('.')[0]; 
    console.log('End Date time', this.endDateTime);

    const payload = {
      beatId: this.beatId,
      activityDate: this.startDateTime,
      startTimeDate: this.startDateTime,
      endTimeDate: this.endDateTime,
      soId: {
        id: this.userDetails.userId,
      },
      startTime: this.startTimePart,
      endTime:endTimePart,
      dailyActivityId: {
        id: this.activityId,
      },
      tourPlanDtlId: {
        id: 5,
      },
    };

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
