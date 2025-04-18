import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { AlertController, ModalController, LoadingController, ToastController } from '@ionic/angular';
import { Calendar } from 'primeng/calendar';
import { TourService } from '../service/tour.service';
import { catchError, map, throwError } from 'rxjs';

@Component({
  selector: 'app-my-tourplan',
  templateUrl: './my-tourplan.component.html',
  styleUrls: ['./my-tourplan.component.scss'],
  providers: [DatePipe]
})
export class MyTourplanComponent  {
  @ViewChild('calendar') calendar !: Calendar;
  display = false;
  minDate:Date | undefined;
  maxDate:Date | undefined;

  selectedMinDate:any;
  selectedMaxDate:any;
  tourPlanList:any = [];
  userDetails: any;

  planListArr = new Array(10);
  loaded = false;
  noDataFoundShow:boolean=false
  tourPlanListDraft: any = null;

   openCalendar(event: any) {
    console.log(this.calendar);
    this.display = true;
    //  this.calendar.show();
      this.calendar.showOverlay();
     event.stopPropagation();
   }



  constructor(
    private tourService : TourService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.minDate = new Date();

    // Add 60 days to the Date object.
    const sixtyDaysFromToday = this.minDate .setDate(this.minDate .getDate() + 60);
    this.maxDate = new Date(sixtyDaysFromToday);
    // Use the Date object's toLocaleDateString() method to format the date as a string.
    // const formattedDate = sixtyDaysFromToday.toLocaleString();

    // Display the formatted date in your Angular application.
    console.log(new Date(sixtyDaysFromToday));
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
          handler: async (data: any) => {
            this.router.navigate(['/main'])
          }
        }
      ]
    }).then((res:any) => {
      res.present();
    });
  }

  ionViewDidEnter(){
    this.fetchTourPlanList().subscribe({});
  }

  loadSavedData() {
    const savedData = localStorage.getItem('savedTourPlanData');
    console.log(savedData);

    if (savedData) {
      const parsedData = JSON.parse(savedData);
      console.log('parsedData-->> ', parsedData);

      // parsedData.users.forEach((user: any) => {
      //   this.usersArray.push(this.fb.group(user));
      // });
    }
  }

  fetchTourPlanList() {
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response$ = this.tourService.fetchTourPlan(soId)?.pipe(
      map((res:any)=> {
        this.loaded = true;
        if(res?.status === 200){
          console.log(res?.data);
          this.tourPlanList = res?.data;
          return res?.data;
        }else{

        }
      }
    ),
    // map((res:any)=>{
    //   const savedData = localStorage.getItem('savedTourPlanData');
    //   console.log('parsedData-->> ', savedData);
    //   if (savedData) {
    //     const parsedData = JSON.parse(savedData);
    //     // console.log('parsedData-->> ', parsedData);

    //     // parsedData.users.forEach((user: any) => {
    //     //   this.usersArray.push(this.fb.group(user));
    //     // });

    //     this.tourPlanListDraft = parsedData;
    //     this.noDataFoundShow=false;
    //   }
    // }),
    catchError((err: any) => {
      console.log(err);
      this.noDataFoundShow=true
      this.loaded = true

      const savedData = localStorage.getItem('savedTourPlanData');
      console.log('parsedData-->> ', savedData);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // console.log('parsedData-->> ', parsedData);

        // parsedData.users.forEach((user: any) => {
        //   this.usersArray.push(this.fb.group(user));
        // });

        this.tourPlanListDraft = parsedData;
        this.noDataFoundShow=false;
      }
      return throwError(() => err);

    })
  )
    return response$;
  }

  rangeDates !: Date[];

  getDateRange(event:any){
    console.log(event);
    console.log('rangeDates-->> ', this.rangeDates?.length);
    if(this.rangeDates?.length > 1){
      this.selectedMinDate = this.datePipe.transform(this.rangeDates[0], 'YYYY-MM-dd');
      this.selectedMaxDate = this.datePipe.transform(this.rangeDates[1], 'YYYY-MM-dd');
      console.log(this.selectedMinDate, this.selectedMaxDate);

    }
  }


  gotToCreateTourPlan(){
   // this.router.navigate(['/main/tourplan/create-tourplan'])
   if (this.tourPlanList?.some((plan: { planStatus: string; }) => plan.planStatus === 'Approval Pending')){
    this.presentToast(`Approval Pending already exist.You can't create new Tour Plan.` )
   }
   else{
    this.router.navigate(['/main/tourplan/beat-beatType'])
   }
  //  else{
  //   this.presentToast('Tour plan Draft Found. Please submit the record first to create a new Plan.')
  //  }

  }

  gotoPlanDetail(data:any){
    this.router.navigate(['/main/tourplan/edit-tourplan', data?.id])
  }

  gotoPlanDetailDraft(data:any){
    // this.router.navigate(['/main/tourplan/my-tourplan-draft'])
  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 2500,
      position: 'top',
    });

    await toast.present();
  }
  // get hasPendingPlan(): boolean {
  //   return this.tourPlanList?.some((plan: { planStatus: string; }) => plan.planStatus === 'Approval Pending');
  // }





}
