import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TourService } from '../service/tour.service';
import { map } from 'rxjs';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { AlertController, LoadingController, ModalController, Platform } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-tourplan',
  templateUrl: './create-tourplan.component.html',
  styleUrls: ['./create-tourplan.component.scss'],
  providers:[DatePipe]
})
export class CreateTourplanComponent implements OnInit{

  displayDateInput = true;
  minDate:Date | undefined;
  maxDate:Date | undefined;

  selectedMinDate:any = null;
  selectedMaxDate:any = null;
  rangeDates !: Date[];

  tourForm !: FormGroup;
  fromDate:any;
  toDate: any;
  activityList: any;
  openBeatListModal = false;
  userDetails: any;
  beatList: any;
  beatModal: string = '';
  displayBeatModal:any;
  displayRemarksModal: any = '';
  displaySrUserModal: any = '';
  srUserList: any;

  constructor(private tourService : TourService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private platform: Platform
  ) { 
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.minDate = new Date();

    const sixtyDaysFromToday = this.minDate.setDate(this.minDate .getDate() + 60);
    this.maxDate = new Date(sixtyDaysFromToday);
    console.log(new Date(sixtyDaysFromToday));

    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });
  }

  ionViewDidEnter(){
    this.displayDateInput = true;
    this.rangeDates = [];
    this.tourForm.reset();
    this.presentingElement = document.querySelector('.ion-page');
    this.selectedMaxDate = null;
    this.selectedMinDate = null;
  }


  ngOnInit(): void {
   this.fetchAllTourActivity().subscribe();
   this.createTourForm();
   this.addTourPlanDetails('');
   this.patchSelectedDateRangeData('', '');
   this.fetchBeatList()?.subscribe();
   this.fetchSrUserList()?.subscribe();

  //  console.log('Date Array-->> ', this.getDateArray(new Date('2024-05-07'), new Date('2024-06-05')));
   
  }

  getDateRange(event:any){
    console.log(this.rangeDates,event);
    console.log('rangeDates-->> ', this.rangeDates?.length);
    if(this.rangeDates?.length > 1){
      this.selectedMinDate = this.datePipe.transform(this.rangeDates[0], 'YYYY-MM-dd');
      this.selectedMaxDate = this.datePipe.transform(this.rangeDates[1], 'YYYY-MM-dd');
      console.log(this.selectedMinDate, this.selectedMaxDate);
      if(this.selectedMinDate !== null && this.selectedMaxDate !== null){
        const selectedDateRangeSize = this.getDateArray(new Date(this.selectedMinDate), new Date(this.selectedMaxDate));
        if(selectedDateRangeSize.length < 21){
          this.alertController.create({
            message: 'Please select minimum 21 days date range!',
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
                  // this.router.navigate(['/main/retailing/outlet-list', localStorage.getItem('beatId'), 'test dcc'])
                }
              }
            ]
          }).then((res:any) => {
            res.present();
          });
        }else{
          this.displayDateInput = false;
          this.patchSelectedDateRangeData(this.selectedMinDate, this.selectedMaxDate);
        }
      }
      
    }
  }

  minDateRangeSelectionCheck(date1:any, date:2){

  }

  createTourForm() {
    this.tourForm = this.fb.group({
      soId: {
        id: ['']
      },
      planStatus: [''],
      tourPlanStartDate: [''],
      tourPlanEndDate: [''],
      tourDays: [''],
      tourPlanDtlVo: this.fb.array([])
    })
  }

  get tourPlanDtlVo() {
    return this.tourForm.controls["tourPlanDtlVo"] as FormArray;
  }

  addTourPlanDetails(planDate:any) {
    return this.fb.group({
        id: [''],
        planDate: [this.datePipe.transform(planDate, 'YYYY-MM-dd')],
        planDateDisplay: [planDate],
        beatId: null,
        joinWorkUserId: null,
        tourPlanActivityMstId: [null, Validators.required],
        tourPlanActivityName: ['Activity'],
        userReason: [''],
        planDetails: ['', Validators.required],
        userSelected: [false]
    });
  }

  fetchAllTourActivity() {
    const response$ = this.tourService.fetchTourActivityList()?.pipe(
      map((res:any)=> {
        if(res?.status === 200){
          console.log(res?.data);
          this.activityList = res?.data;
          return res?.data;
        }
      }
    ),
    map((res:any)=>{
      
    }))
    return response$;
  }

  fetchBeatList() {
    const soId = this.userDetails?.userId;
    const response$ = this.tourService.fetchBeatList(soId)?.pipe(
      map((res:any)=> {
        if(res?.status === 200){
          console.log(res?.data);
          this.beatList = res?.data;
          return res?.data;
        }
      }
    ),
    map((res:any)=>{
      
    }))
    return response$;
  }

  fetchSrUserList() {
    const soId = this.userDetails?.userId;
    const response$ = this.tourService.fetchJointsWorkUserList(soId)?.pipe(
      map((res:any)=> {
        if(res?.status === 200){
          console.log(res?.data);
          this.srUserList = res?.data;
          return res?.data;
        }
      }
    ),
    map((res:any)=>{
      
    }))
    return response$;
  }

  
  patchSelectedDateRangeData(date1:any, date2:any){
    const staeRangeArr = this.getDateArray(new Date(date1), new Date(date2))
    console.log(staeRangeArr.length);
    this.tourForm.patchValue({
      soId: {
      id: this.userDetails?.userId
      },
      planStatus: 'Submitted',
      tourPlanStartDate: date1,
      tourPlanEndDate: date2,
      tourDays: staeRangeArr.length
    })

    
    
    // Tour Details Patch Code -->> 
    for (let index = 0; index < staeRangeArr.length; index++) {
      this.tourPlanDtlVo.push(this.addTourPlanDetails(staeRangeArr[index]))

    }
  }


  presentingElement:any = null;
  selectActivity(index:any, activity:any){
    console.log(index, activity);
    this.displayBeatModal = '';
    this.tourPlanDtlVo.at(index).patchValue({
      tourPlanActivityMstId: {id:activity?.id},
      tourPlanActivityName: activity?.tourPlanActivityName,
      userSelected: false
    })
    if(activity?.tourPlanActivityName === 'Retailing'){
      this.openBeatListModal = true;
      this.modalController.dismiss('open-modal'+index);
      // this.modalController.create({});
      this.displayBeatModal = index;
      this.beatModal = 'open-modal-beat'+index;
    }else if(+activity?.id === +8){
      this.displaySrUserModal = index;
      this.modalController.dismiss('open-modal'+index);
    }else{
      this.displayRemarksModal = index;
      this.modalController.dismiss('open-modal'+index);
    }
  }

  selectBeatName(index:any, beat:any){
    this.tourPlanDtlVo.at(index).patchValue({
      joinWorkUserId: this.tourPlanDtlVo.at(index).get('userSelected')?.value ? this.tourPlanDtlVo.at(index).get('joinWorkUserId')?.value  : null,
      beatId: {id: beat?.beatId},
      planDetails: 
      (this.tourPlanDtlVo.at(index).get('planDetails')?.value != '' 
       && this.tourPlanDtlVo.at(index).get('userSelected')?.value) ? this.tourPlanDtlVo.at(index).get('planDetails')?.value + ' - '+ beat?.beatName : beat?.beatName
    });
    this.modalController.dismiss('open-modal'+index);
    this.modalController.dismiss('beat-modal'+index);
    this.displayBeatModal = '';
  }

  // @Output() exit: EventEmitter<any> = new EventEmitter();
  activityReason = ''
  submitReason(index:any, comments:any){
    this.modalController.dismiss('open-modal'+index);
    this.tourPlanDtlVo.at(index).patchValue({
      planDetails: comments,
      userSelected: false,
      joinWorkUserId: null,
      beatId: null
    });
    this.activityReason = '';
    
    // this.modalController.dismiss('open-modal'+index);
    // this.exit.emit(true)
  }

  selectSrUser(index:any, user:any){
    this.tourPlanDtlVo.at(index).patchValue({
      planDetails: user?.fullName,
      userSelected: true,
      joinWorkUserId: {id: user?.id}
    });

    this.modalController.dismiss('open-modal'+index);
    this.modalController.dismiss('modal-sr-user'+index);
    this.displaySrUserModal = '';
    this.displayBeatModal = index;
    this.beatModal = 'open-modal-beat'+index;
  }


  formatDate(date:Date) {

    var day = date.getDate();
    var month = date.getMonth()+1;
    var year = date.getFullYear();
  
    return year + '-' + month + '-' + day;
  }
  
   getDateArray(start:any, end:any) {
      var arr = new Array();
      var dt = new Date(start);
      while (dt <= end) {
          arr.push(this.formatDate(new Date(dt)));
          dt.setDate(dt.getDate() + 1);
      }
      return arr;
  }

  goToBackPage(){
    this.alertController.create({
      // header: 'Store Check-Out',
      // subHeader: 'Enter information requested',
      message: 'Are you sure you want to Exit? Your Data will be lost!',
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
            this.router.navigate(['/main/tourplan/my-tourplan'])
          }
        }
      ]
    }).then((res:any) => {
      res.present();
    });
  }


  submitTourPlan(){
    
    const payload = this.tourForm.value;

    // payload.so.id = this.userDetails?.userId;
    console.log(this.tourForm.value);
    // lo
    if(this.tourForm.valid){
      this.loadingController.create({
        message: 'Loading...'
      }).then((loading:any) => {
        loading.present();
        this.tourService.saveTourPlan(payload).subscribe((res:any)=> {
          loading.dismiss();
          if(res.status === 200){
            this.router.navigate(['main/tourplan/my-tourplan'])
          }
        },
      (error:any)=> {
        loading.dismiss();
        console.log(error);
        
      })
      })
    }else{
      console.log('Form Not Valid!!!');
      
    }
    
  }


}










