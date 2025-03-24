import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TourService } from '../service/tour.service';
import { debounceTime, map } from 'rxjs';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { AlertController, LoadingController, ModalController, Platform, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-draft-tour-plan',
  templateUrl: './draft-tour-plan.component.html',
  styleUrls: ['./draft-tour-plan.component.scss'],
})
export class DraftTourPlanComponent  implements OnInit {
  tourForm !: FormGroup;

  goToBackPage() {
    this.alertController.create({
      // header: 'Store Check-Out',
      // subHeader: 'Enter information requested',
      message: 'Are you sure you want to Exit? Your Data will be saved for Draft.',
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

  constructor(private tourService : TourService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private platform: Platform,
    private toastController: ToastController) { 
      this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    }

    activityList: any;
    openBeatListModal = false;
    userDetails: any;
    beatList: any;
    beatModal: string = '';
    displayBeatModal: any;
    displayRemarksModal: any = '';
    displaySrUserModal: any = '';
    displayBeatTypeModal : any = '';
    srUserList: any;
    showValidationMessage: boolean = false;

  parsedTourplanData:any;



  ngOnInit() {
    this.fetchAllTourActivity().subscribe();
    this.createTourForm();
    // this.addTourPlanDetails('', '');
    this.fetchSrUserList()?.subscribe();
    // this.fetchBeatType()?.subscribe();
    // this.fetchTotalDays();
    this.fetchBeatTypeMstBySoId().subscribe();



    const savedData = localStorage.getItem('savedTourPlanData');
      if (savedData) {
         this.parsedTourplanData = JSON.parse(savedData);
        console.log('parsedData-->> ', this.parsedTourplanData);
        
        // parsedData.users.forEach((user: any) => {
        //   this.usersArray.push(this.fb.group(user));
        // });
        this.patchTourForm(this.parsedTourplanData);
      }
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

  addTourPlanDetails(planDtl:any, planDate:any,color:any) {
    console.log('planDate-->', planDate);
    console.log('color-->', color);
    console.log('planDtl--->> ', planDtl);
    
    return this.fb.group({
      id: [''],
      planDate: [this.datePipe.transform(planDate, 'YYYY-MM-dd')],
      planDateDisplay: [planDate],
      beatId: [planDtl?.beatId],
      beatNameDisplay: [planDtl?.beatNameDisplay],
      joinWorkUserId: [planDtl?.joinWorkUserId],
      joinWorkUserNameDisplay: [planDtl?.joinWorkUserNameDisplay],
      tourPlanActivityMstId: [planDtl?.tourPlanActivityMstId, Validators.required],
      tourPlanActivityName: [planDtl?.tourPlanActivityName],
      userReason: [planDtl?.userReason],
      planDetails: [planDtl?.planDetails, Validators.required],
      userSelected: [false],
      color: [planDtl?.color],
      beatTypeId:[planDtl?.beatTypeId?.id],
      beatTypeNameDisplay: [planDtl?.beatTypeId],
      soBeatTypeMapping: [{id : planDtl?.soBeatTypeMapping?.id}]
    });
  }

  getColorForActivity(activity: any) {
    // Add logic to determine the color based on activity properties
    // For example:
    switch (activity.tourPlanActivityName) {
      case 'Retailing':
        return 'Plan1';
      case 'Leave':
        return 'Plan4';
      case 'Holiday':
        return 'Plan8';
      case 'Weekly Off':
          return 'Plan9';
      case 'Distributor Search':
        return 'Plan5';
      case 'Head Office Visit':
        return 'Plan6';
      case 'Meeting':
        return 'Plan7';
      case 'Joint Working':
        return 'Plan3';
      case 'Distributor Visit':
        return 'Plan2';
      default:
        return 'grey';
    }
  }

  presentingElement:any = null;
  selectActivity(index:any, activity:any){
    console.log('index--->> ',index);
    console.log(activity);
    console.log("select activity-->",this.tourPlanDtlVo);
    console.log("Beat List-->",this.beatList);
    this.tourPlanDtlVo.at(index).patchValue({
      planDetails :''
    })

    this.tourPlanDtlVo.at(index).patchValue({
      tourPlanActivityMstId: {id:activity?.id},
      tourPlanActivityName: activity?.tourPlanActivityName,
      userSelected: false,
      color:activity?.color
    })
    console.log(this.tourPlanDtlVo.at(index).value);
    if(activity?.tourPlanActivityName === 'Retailing'){
      console.log('in Retailing.....');
      this.openBeatListModal = true;
      this.modalController.dismiss('open-modal'+index);
      this.displayBeatModal = index;
      this.beatModal = 'open-modal-beat'+index;
    }else if(+activity?.id === +8){
      this.displaySrUserModal = index;
      this.modalController.dismiss('open-modal'+index);
    }else{

      this.displayRemarksModal = index;
      this.modalController.dismiss('open-modal'+index);
      // this.modalController.create('open-modal-remarks' + index);
      console.log('in reason..modal-- this.displayRemarksModal -->> ', this.displayRemarksModal);
    }

    this.tourForm.valueChanges.pipe(debounceTime(1000)).subscribe((values:any) => {
      this.autoSave(values);
    });
  }

  autoSave(valuesChangesData: any) {
    console.log('valuesChangesData--->> ', valuesChangesData);
    localStorage.setItem('savedTourPlanData', JSON.stringify(valuesChangesData));
    this.presentToast('Data drafted successfully.');
  }

  selectBeatName(index: any, beat: any) {
    console.log("Beat Type--->",beat);

    const beatId = beat?.beatId?.id;
    // const beatType = this.beatTypeMapping[beat?.beatId];
    const beatType = beat?.beatTypeId?.beatType;
    console.log("Beat type--->",beatType);

    this.tourPlanDtlVo.at(index).patchValue({
      beatId: { id: beatId },
       planDetails: this.tourPlanDtlVo.at(index).get('userSelected')?.value ?
       this.tourPlanDtlVo.at(index).get('planDetails')?.value + '-' + beat?.beatId?.beatName + '-' + beatType :
       (beatType ? beat?.beatId?.beatName+ '-' + beatType : beat?.beatId.beatName), // Always concatenate beat and type
      beatTypeId: {id: beat?.beatTypeId?.id} , //? { id: beatType.id } : null,,,,, Auto-patch beat type if it exists
      beatTypeNameDisplay: beatType , //? beatType.fieldName : '' Display beat type
      soBeatTypeMapping:  {id: beat?.id} 
  });
    if (!beatType) {
        this.displayBeatTypeModal = index; // Open modal if no beat type is set
    }
    console.log("Tour plan dtl--> ",this.tourPlanDtlVo);
    this.displayBeatModal = '';
    this.modalController.dismiss('open-modal' + index);
    this.modalController.dismiss('beat-modal' + index);
  }

  activityReason = '';
  submitReason(index: any, comments: any) {
    if (!comments || comments.trim() === '') {
      this.showValidationMessage = true;
      return;
    }
    this.showValidationMessage = false;
    this.displayRemarksModal = -1;
    this.modalController.dismiss('open-modal' + index);
    this.tourPlanDtlVo.at(index).patchValue({
      planDetails: comments,
      userSelected: false,
      joinWorkUserId: null,
      beatId: null,
      beatTypeId : null,
      soBeatTypeMapping: null
    });
    this.activityReason = '';

    // this.modalController.dismiss('open-modal'+index);
    // this.exit.emit(true)
  }

  selectSrUser(index: any, user: any) {

    // if(this.tourPlanDtlVo.at(index).get('joinWorkUserNameDisplay')?.value !== '' &&
    // this.tourPlanDtlVo.at(index).get('beatId')?.value !== ''){
    //   this.tourPlanDtlVo.at(index).patchValue({
    //     planDetails: ''
    //   });
    // }
    console.log("tour plan detailsVo user ----> ", this.tourPlanDtlVo);

    this.tourPlanDtlVo.at(index).patchValue({
      // planDetails: user?.fullName,
      joinWorkUserNameDisplay:  user?.fullName,
      planDetails:  this.tourPlanDtlVo.at(index).get('planDetails')?.value ? + '-' + user?.fullName : user?.fullName,
      userSelected: true,
      joinWorkUserId: {id: user?.id}
    });

    this.modalController.dismiss('open-modal'+index);
    this.modalController.dismiss('modal-sr-user'+index);
    this.displaySrUserModal = '';
    this.displayBeatModal = index;
    this.beatModal = 'open-modal-beat'+index;
  }

  patchTourForm(parsedTourplanData:any) {
    const statRangeArr = this.getDateArray(new Date(parsedTourplanData?.tourPlanStartDate), new Date(parsedTourplanData?.tourPlanEndDate))
    this.tourForm.patchValue({
      soId: {
      id: this.userDetails?.userId
      },
      planStatus: 'Draft',
      tourPlanStartDate: parsedTourplanData?.tourPlanStartDate,
      tourPlanEndDate: parsedTourplanData?.tourPlanEndDate,
      tourDays: parsedTourplanData?.tourDays
    })

    for (let index = 0; index < parsedTourplanData?.tourPlanDtlVo.length; index++) {
      const activity = statRangeArr[index];
      console.log('activity-->> ', activity);
      this.tourPlanDtlVo.push(this.addTourPlanDetails(parsedTourplanData?.tourPlanDtlVo[index], activity, activity.color || ''));
    }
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

  formatDate(date:Date) {

    var day = date.getDate();
    var month = date.getMonth()+1;
    var year = date.getFullYear();

    return year + '-' + month + '-' + day;
  }

  fetchAllTourActivity() {
    const response$ = this.tourService.fetchTourActivityList()?.pipe(
      map((res: any) => {
        if (res?.status === 200) {
          console.log(res?.data);
          this.activityList = res?.data.map((activity: any) => ({
            ...activity,
            color: this.getColorForActivity(activity) // or use a default color like 'color: 'blue''
          }));
          console.log("check data---->",this.activityList);

          return this.activityList;
        }
        return [];
      })
    );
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

  
  fetchBeatTypeMstBySoId() {
    return this.tourService.fetchActiveBeatMappingListSO(this.userDetails?.userId)?.pipe(
      map((res:any)=> {
        console.log(res);
        // this.beatTypeArr = res?.data;
        // this.populateBeats();
        // console.log(this.beatTypeArr);
        if(res?.data.length > 0){
          // this.patchBeatTypeForm(res?.data);
          this.beatList = res?.data;
        }
      })
    )
  }

  submitTourPlan(){


    const payload = this.tourForm.value;

    // payload.so.id = this.userDetails?.userId;
    payload.planStatus = 'Approval Pending'
    console.log(payload);
    // lo
    if(this.tourForm.valid){
      this.loadingController.create({
        message: 'Loading...'
      }).then((loading:any) => {
        loading.present();
        this.tourService.saveTourPlan(payload).subscribe((res:any)=> {
          loading.dismiss();
          if(res.status === 200){
            localStorage.removeItem('savedTourPlanData');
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

async presentToast(msg: any) {
  const toast = await this.toastController.create({
    message: `${msg}`,
    duration: 2500,
    position: 'top',
  });

  await toast.present();
}

showToast1(){
  this.presentToast('Please Fill up All Fields.');
}

}
