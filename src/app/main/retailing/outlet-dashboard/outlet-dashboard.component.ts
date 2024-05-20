import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { map } from 'rxjs';
import { RetailingService } from '../service/retailing.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-outlet-dashboard',
  templateUrl: './outlet-dashboard.component.html',
  styleUrls: ['./outlet-dashboard.component.scss'],
  providers: [DatePipe]
})
export class OutletDashboardComponent  {

  attendance:any
  outlet:any
  beatId:any
  userDetails: any;
  attendanceButton: boolean = true;

  constructor(private route : Router,
    private activatedRoute : ActivatedRoute,
    private retailingService: RetailingService,
    private loadingController: LoadingController,
    private datePipe: DatePipe,
    private alertController: AlertController
  ) { 
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');
    this.beatId = JSON.parse(localStorage.getItem('beatId') || '');
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }


  ionViewDidEnter(){
    this.attendance = JSON.parse(localStorage.getItem('attendance') || '');
    this.checkTodaysAttendance(this.attendance );
    this.loadingController.create({
      message: 'Loading...'
    }).then((loading:any) => {
      loading.present();
      console.log();
      const outletActivity = JSON.parse(localStorage.getItem('outletActivity') || '');
      if(outletActivity === ''){
        this.saveLogAndActivity();
      }
      loading.dismiss()
    })
    
    
  }
  checkTodaysAttendance(data:any) {
    if(data?.date === this.datePipe.transform(new Date(), 'YYYY-MM-dd')){
      this.attendanceButton = false;
    }else{
      this.attendanceButton = true;
    }
    
  }
  saveLogAndActivity() {
    const payload = {
      "activityDate": new Date().toISOString(),
      "startTimeDate": new Date().toISOString(),
      "soId": {
          "id": this.userDetails?.userId
      },
      "dailyActivityId": {
          "id": 1
      },
      "tourPlanDtlId": {
          "id" : JSON.parse(localStorage.getItem('tourPlanDtlId') || '')
      },
      "beatId" : this.beatId,
      "outletId": +this.activatedRoute.snapshot.params['id']
    }
    console.log('payload-->> ', payload);

    if(payload){
      this.retailingService.saveSoActivity(payload).subscribe((res:any)=> {
        if(res.status === 200){
          console.log(res?.data);
          localStorage.setItem('outletActivity',JSON.stringify(res?.data));
        }
      }),
      (err:any) => {
        console.log(err);
        
      }
    }
    
  }
  callOutletDetails() {
    const outletId = this.activatedRoute.snapshot.params['id'];
    const response$ = this.retailingService.fetchOutletDetails(outletId)?.pipe(
      map((res:any) => {
        if(res.status === 200){
          console.log(res?.data);
          // this.todaysTourPlan = res?.data;

        }
      })
    )

    return response$;
  }
  gotoAttendance(){
    this.route.navigate(['/main/attendance']);

  }

  gotoBeginVisit(){
    this.route.navigate(['/main/retailing/outlet-dashboard/begin-visit-map',this.outlet.id]);
  }
  goToOutletList(){
    this.route.navigate(['/main/retailing/outlet-list',this.beatId]);
  }

  goToBackPage(){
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
          handler:() => {
            localStorage.setItem('outletActivity',JSON.stringify(""));
            this.route.navigate(['/main/retailing/outlet-list', this.beatId]);
          }
        }
      ]
    }).then((res:any) => {
      res.present();
    });
  }

}
