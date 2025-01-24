import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { AlertController, ModalController, LoadingController } from '@ionic/angular';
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
    private loadingController: LoadingController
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

  ionViewDidEnter(){
    this.fetchTourPlanList().subscribe({});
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
        }
      }
    ),
    map((res:any)=>{

    }),
    catchError((err: any) => {
      console.log(err);
      this.noDataFoundShow=true
      this.loaded = true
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
   this.router.navigate(['/main/tourplan/beat-beatType'])
  }

  gotoPlanDetail(data:any){
    this.router.navigate(['/main/tourplan/edit-tourplan', data?.id])
  }


}
