import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { DatePipe } from '@angular/common';
import { AlertController, LoadingController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss'],
})
export class TimelineComponent implements OnInit {

  userDtl: any;
  soId: any
  timelineData: any[] = [];
  currentDate: any
  noDataFoundShow: boolean = false;
  selectedDate: any;


  constructor(private userService: UserService, private datePipe: DatePipe,
    private loadingController: LoadingController, private alertController: AlertController,
    private router: Router,
  ) {

    this.userDtl = JSON.parse(localStorage.getItem('userDetails') || '');
    this.soId = this.userDtl.userId
    console.log("So Id ", this.soId);
    this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    console.log("Current Date", this.currentDate);
    this.selectedDate = this.currentDate;


  }


  ngOnInit() {
    this.callTimeLine();
  }

  callTimeLine() {
    const payload = {
      soId: this.soId,
      // activityDate: "2024-05-17"
      // activityDate:this.selectedDate
      activityDate: this.convertToApiDate(this.selectedDate)
    };

    this.userService.fetchTimeLine(payload)?.subscribe({
      next: (data: any) => {
        console.log("Fetch Time Line", data);

        if (data.status === 200) {
          this.timelineData = data.data;
          this.processRepeatedOutlets(data.data);
          console.log("After store data ", this.timelineData);
        } else if (data.status === 404) {

        } else {
          console.error('Failed to fetch:', data.status, data.message);
        }
      },
      error: (error: any) => {
        this.noDataFoundShow = true
        console.error("Error fetching timeline:", error);
      },
    });
  }

  convertToApiDate(date: string) {
    if (!date) return date;

    // If already in yyyy-MM-dd, return as is
    if (date.includes('-') && date.split('-')[0].length === 4) {
      return date;
    }

    // Convert dd-MM-yyyy → yyyy-MM-dd
    const [day, month, year] = date.split('-');
    return `${year}-${month}-${day}`;
  }

  changeDate(event: any) {
    // this.noDataFoundShow=false
    console.log(event.target.value);
    // this.showImageArr = [];
    this.loadingController.create({
      message: 'Loading...'
    }).then((loading: any) => {
      loading.present();
      setTimeout(() => {
        // this.selectedDate = event.target.value.includes('T') ? event.target.value?.split('T')[0] : event.target.value;

        this.selectedDate = event.target.value.includes('T')
          ? event.target.value.split('T')[0]
          : event.target.value;
        this.callTimeLine();
        this.noDataFoundShow = false
        loading.dismiss();
      }, 1000);
    });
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
  //   highlightedOutletIds: Set<number> = new Set();

  // processRepeatedOutlets(data: any[]) {
  //   const outletCount: { [key: number]: number } = {};

  //   data.forEach(item => {
  //     if (item.outletId) {
  //       outletCount[item.outletId] = (outletCount[item.outletId] || 0) + 1;
  //     }
  //   });

  //   for (const outletId in outletCount) {
  //     if (outletCount[outletId] > 1) {
  //       this.highlightedOutletIds.add(Number(outletId));
  //     }
  //   }

  //   this.timelineData = data;
  //   console.log("Highlights Ids:",this.highlightedOutletIds);


  // }
  highlightedOutletIds: number[] = [];

  processRepeatedOutlets(data: any[]) {
    const outletCount: { [key: number]: number } = {};

    data.forEach(item => {
      if (item.outletId) {
        outletCount[item.outletId] = (outletCount[item.outletId] || 0) + 1;
      }
    });

    this.highlightedOutletIds = []; // clear previous data

    for (const outletId in outletCount) {
      if (outletCount[outletId] > 1) {
        const id = Number(outletId);
        if (!this.highlightedOutletIds.includes(id)) {
          this.highlightedOutletIds.push(id);
        }
      }
    }

    this.timelineData = data;
    console.log("Highlights Ids:", this.highlightedOutletIds);
  }



}
