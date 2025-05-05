import { Component, OnInit } from '@angular/core';
import { OfficialWorkService } from '../../official-work/service/official-work.service';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-mark-leave',
  templateUrl: './mark-leave.component.html',
  styleUrls: ['./mark-leave.component.scss'],
})
export class MarkLeaveComponent implements OnInit {
  currDate: any;
  comment: string = '';
  userDetails: any;
  activityId: any;
  leaveActiType: any;
  selctedChip: any;
  event: any;
  chipId: any;
  tourPlanId: any;
  endDateTime: any;

  constructor(
    private officialWorkService: OfficialWorkService,
    private router: Router,
    private toastController: ToastController,
    private datePipe: DatePipe
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.leaveActiType = [
      { id: 13, name: 'Leave', selected: true },
      { id: 14, name: 'Holiday', selected: false },
      { id: 15, name: 'Weekly Off', selected: false },
    ];
    this.selctedChip = 2;
    const tourPlanIdString = localStorage.getItem('tourPlanDtlId');
    this.tourPlanId = tourPlanIdString ? JSON.parse(tourPlanIdString) : null;

    this.currDate = new Date().toISOString();

    console.log('CURRENT DATE FOR LEAVE', this.currDate);
  }
  ngOnInit() {
    this.selctedChip = 13;
    this.comment = '';
  }

  changeSelectedChip(event: any, chipId: any) {
    console.log(event, chipId);
    this.event = event;
    this.chipId = chipId;
    console.log(event, chipId);
    if (event === 'Weekly Off') {
      this.selctedChip = chipId;
    } else if (event === 'Leave') {
      this.selctedChip = chipId;
    } else {
      this.selctedChip = chipId;
    }
  }

  goToDashboard() {
    this.endDateTime = new Date().toISOString();
    const payload: any = {
      activityDate: this.currDate,
      startTimeDate: this.currDate,
      endTimeDate: this.endDateTime,
      soId: {
        id: this.userDetails.userId,
      },
      dailyActivityId: {
        id: this.chipId,
      },
      userRemarks: this.comment,
      systemRemarks: this.event,
    };
    if (this.tourPlanId) {
      payload.tourPlanDtlId = {
        id: this.tourPlanId.id,
      };
    }
    console.log('check Payload---->', payload);
    this.officialWorkService.saveOfficialActivity(payload)?.subscribe({
      next: (data: any) => {
        if (data.status === 200) {
          console.log('Activity Add successfully', data);
          this.showToast();

          this.router.navigate(['/main']);
        } else {
          console.error('Faild to add activity', data.status);
        }
      },
      error: (err: any) => {
        console.log(err);
      },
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

  showToast() {
    this.presentToast('Your Mark Leave Submitted Successfully.');
  }

  showToast1() {
    this.presentToast('Please Enter Comment.');
  }
}
