import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TourService } from '../service/tour.service';
import { Observable, Subject, Subscription, map } from 'rxjs';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import {
  AlertController,
  LoadingController,
  ModalController,
} from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-tourplan',
  templateUrl: './edit-tourplan.component.html',
  styleUrls: ['./edit-tourplan.component.scss'],
})
export class EditTourplanComponent implements OnInit {
  displayDateInput = true;
  minDate: Date | undefined;
  maxDate: Date | undefined;

  selectedMinDate: any;
  selectedMaxDate: any;
  rangeDates!: Date[];

  tourForm!: FormGroup;
  fromDate: any;
  toDate: any;
  activityList: any;
  openBeatListModal = false;
  userDetails: any;
  beatList: any;
  beatModal: string = '';
  displayBeatModal: any;
  displayRemarksModal: any = '';
  displaySrUserModal: any = '';
  srUserList: any;
  tourplanDtl: any;
  beatTypeArr: any;
  showValidationMessage: boolean = false;
  displayBeatTypeModal: any = '';

  constructor(
    private tourService: TourService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private activateRoute: ActivatedRoute
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  ionViewDidEnter() {
    // this.tourForm.reset();
    this.displayDateInput = true;
    this.fetchAllTourActivity().subscribe();

    //  this.patchSelectedDateRangeData('', '');
    //  this.fetchBeatList()?.subscribe();
    this.fetchBeatTypeMstBySoId().subscribe();
    this.fetchSrUserList()?.subscribe();
    this.presentingElement = document.querySelector('.ion-page');
    this.fetchTourPlanById().subscribe({});
    this.fetchBeatType()?.subscribe();
  }

  ngOnInit(): void {
    console.log();
    this.createTourForm();
    this.addTourPlanDetails('', '');
  }

  fetchTourPlanById() {
    this.rangeDates = [];
    // this.tourForm.reset();
    this.tourPlanDtlVo.clear();
    const planId = this.activateRoute.snapshot.params['id'];
    const response$ = this.tourService.fetchTourPlanById(planId)?.pipe(
      map((res: any) => {
        if (res?.status === 200) {
          console.log('Tour Plan Details-->> ', res?.data);
          this.tourplanDtl = res?.data;
          return res?.data;
        }
      }),
      map((res: any) => {
        this.patchTourPlanForm(res);
      })
    );
    return response$;
  }

  patchTourPlanForm(res: any) {
    // console.log(res);

    this.tourForm.patchValue({
      id: res?.id,
      soId: {
        id: res?.soId?.id,
      },
      planStatus: res?.planStatus,
      tourPlanStartDate: this.datePipe.transform(
        res?.tourPlanStartDate,
        'YYYY-MM-dd'
      ),
      tourPlanEndDate: this.datePipe.transform(
        res?.tourPlanEndDate,
        'YYYY-MM-dd'
      ),
      tourDays: res?.tourDays,
    });

    // res?.tourPlanDtlVo.array.forEach((element:any) => {

    // });

    for (let index = 0; index < res?.tourPlanDtlVo.length; index++) {
      this.tourPlanDtlVo.push(
        this.patchTourPlanDetails(res?.tourPlanDtlVo[index], index)
      );
      // this.patchTourPlanDetails(res?.tourPlanDtlVo[index], index)
    }
  }
  patchTourPlanDetails(data: any, index: any): any {
    console.log(this.getColorForActivity(data?.tourPlanActivityMstId));
    console.log(data);

    return this.fb.group({
      id: data?.id,
      planDate: [this.datePipe.transform(data?.planDate, 'YYYY-MM-dd')],
      planDateDisplay: [data?.planDate],
      beatId:
        data?.soBeatTypeMapping?.beatId != null
          ? { id: data?.soBeatTypeMapping?.beatId?.id }
          : null,
      joinWorkUserId:
        data?.joinWorkUserId != null ? { id: data?.joinWorkUserId?.id } : null,
      tourPlanActivityMstId: { id: data?.tourPlanActivityMstId?.id },
      tourPlanActivityName: data?.tourPlanActivityMstId?.tourPlanActivityName,
      userReason: [''],
      planDetails: data?.planDetails,
      updateDetails: data?.planDetails,
      userSelected: [false],
      color: [this.getColorForActivity(data?.tourPlanActivityMstId)],
      beatTypeId: { id: data?.soBeatTypeMapping?.beatTypeId?.id },
      beatTypeNameDisplay: [data?.soBeatTypeMapping?.beatTypeId?.beatType],
      soBeatTypeMapping: { id: data?.soBeatTypeMapping?.id },
      updateBeatTypeMapping: { id: data?.soBeatTypeMapping?.id },
    });
  }

  getDateRange(event: any) {
    console.log(this.rangeDates, event);
    console.log('rangeDates-->> ', this.rangeDates?.length);
    if (this.rangeDates?.length > 1) {
      this.selectedMinDate = this.datePipe.transform(
        this.rangeDates[0],
        'YYYY-MM-dd'
      );
      this.selectedMaxDate = this.datePipe.transform(
        this.rangeDates[1],
        'YYYY-MM-dd'
      );
      console.log(this.selectedMinDate, this.selectedMaxDate);
      if (this.selectedMinDate !== null && this.selectedMaxDate !== null) {
        const selectedDateRangeSize = this.getDateArray(
          new Date(this.selectedMinDate),
          new Date(this.selectedMaxDate)
        );
        if (selectedDateRangeSize.length < 21) {
          this.alertController
            .create({
              message: 'Please select minimum 21 days date range!',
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
                    // this.router.navigate(['/main/retailing/outlet-list', localStorage.getItem('beatId'), 'test dcc'])
                  },
                },
              ],
            })
            .then((res: any) => {
              res.present();
            });
        } else {
          this.displayDateInput = false;
          this.patchSelectedDateRangeData(
            this.selectedMinDate,
            this.selectedMaxDate
          );
        }
      }
    }
  }

  minDateRangeSelectionCheck(date1: any, date: 2) {}

  createTourForm() {
    this.tourForm = this.fb.group({
      id: [''],
      soId: {
        id: [''],
      },
      planStatus: [''],
      tourPlanStartDate: [''],
      tourPlanEndDate: [''],
      tourDays: [''],
      tourPlanDtlVo: this.fb.array([]),
    });
  }

  get tourPlanDtlVo() {
    return this.tourForm.controls['tourPlanDtlVo'] as FormArray;
  }

  addTourPlanDetails(planDate: any, color: any) {
    return this.fb.group({
      id: [''],
      planDate: [this.datePipe.transform(planDate, 'YYYY-MM-dd')],
      planDateDisplay: [planDate],
      beatId: null,
      beatNameDisplay: [''],
      joinWorkUserId: null,
      joinWorkUserNameDisplay: [''],
      tourPlanActivityMstId: [null, Validators.required],
      tourPlanActivityName: ['Activity'],
      userReason: [''],
      planDetails: ['', Validators.required],
      updateDetails: ['', Validators.required],
      userSelected: [false],
      color: '',
      beatTypeId: null,
      beatTypeNameDisplay: [''],
      soBeatTypeMapping: [''],
      updateBeatTypeMapping: [''],
    });
  }

  // fetchAllTourActivity() {
  //   const response$ = this.tourService.fetchTourActivityList()?.pipe(
  //     map((res:any)=> {
  //       if(res?.status === 200){
  //         console.log(res?.data);
  //         this.activityList = res?.data;
  //         return res?.data;
  //       }
  //     }
  //   ),
  //   map((res:any)=>{

  //   }))
  //   return response$;
  // }

  fetchAllTourActivity() {
    const response$ = this.tourService.fetchTourActivityList()?.pipe(
      map((res: any) => {
        if (res?.status === 200) {
          console.log(res?.data);
          this.activityList = res?.data.map((activity: any) => ({
            ...activity,
            color: this.getColorForActivity(activity), // or use a default color like 'color: 'blue''
          }));
          console.log('check data---->', this.activityList);

          return this.activityList;
        }
        return [];
      })
    );
    return response$;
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

  fetchBeatList() {
    const soId = this.userDetails?.userId;
    const response$ = this.tourService.fetchBeatList(soId)?.pipe(
      map((res: any) => {
        if (res?.status === 200) {
          console.log(res?.data);
          this.beatList = res?.data;
          return res?.data;
        }
      }),
      map((res: any) => {})
    );
    return response$;
  }

  fetchSrUserList() {
    const soId = this.userDetails?.userId;
    const response$ = this.tourService.fetchJointsWorkUserList(soId)?.pipe(
      map((res: any) => {
        if (res?.status === 200) {
          console.log(res?.data);
          this.srUserList = res?.data;
          return res?.data;
        }
      }),
      map((res: any) => {})
    );
    return response$;
  }

  patchSelectedDateRangeData(date1: any, date2: any) {
    const staeRangeArr = this.getDateArray(new Date(date1), new Date(date2));
    console.log(staeRangeArr.length);
    this.tourForm.patchValue({
      soId: {
        id: this.userDetails?.userId,
      },
      planStatus: 'Draft',
      tourPlanStartDate: date1,
      tourPlanEndDate: date2,
      tourDays: staeRangeArr.length,
    });

    // Tour Details Patch Code -->>
    for (let index = 0; index < staeRangeArr.length; index++) {
      const activity = staeRangeArr[index];
      this.tourPlanDtlVo.push(
        this.addTourPlanDetails(activity, activity.color || '')
      );
    }
  }

  presentingElement: any = null;
  selectActivity(index: any, activity: any) {
    console.log('index--->> ', index);
    console.log(activity);
    console.log('select activity-->', this.tourPlanDtlVo);
    console.log('Beat List-->', this.beatList);
    this.tourPlanDtlVo.at(index).patchValue({
      planDetails: '',
    });

    //if((this.tourPlanDtlVo.at(index).get('tourPlanActivityName')?.value !== '' && this.tourPlanDtlVo.at(index).get('tourPlanActivityName')?.value !== null)){
    // this.tourPlanDtlVo.at(index).patchValue({
    //   planDetails: '',
    //   beatTypeId: '',
    //   joinWorkUserId: ''
    // });
    //}
    // const color = this.getColorForActivity(activity?.color);
    // this.displayBeatModal = '';
    this.tourPlanDtlVo.at(index).patchValue({
      tourPlanActivityMstId: { id: activity?.id },
      tourPlanActivityName: activity?.tourPlanActivityName,
      userSelected: false,
      color: activity?.color,
    });
    console.log(this.tourPlanDtlVo.at(index).value);
    if (activity?.tourPlanActivityName === 'Retailing') {
      console.log('in Retailing.....');
      this.openBeatListModal = true;
      this.modalController.dismiss('open-modal' + index);
      this.displayBeatModal = index;
      this.beatModal = 'open-modal-beat' + index;
    } else if (+activity?.id === +8) {
      this.displaySrUserModal = index;
      this.modalController.dismiss('open-modal' + index);
    } else {
      this.displayRemarksModal = index;
      this.modalController.dismiss('open-modal' + index);
      // this.modalController.create('open-modal-remarks' + index);
      console.log(
        'in reason..modal-- this.displayRemarksModal -->> ',
        this.displayRemarksModal
      );
    }
  }

  selectBeatName(index: any, beat: any) {
    // const currentBeatType=this.beatTypeArr.find((type:any) => type.id === this.tourPlanDtlVo.at(index).get('beatTypeId')?.value?.id)
    console.log('Beat Type--->', beat);
    const beatId = beat?.beatId?.id;
    // const beatType = this.beatTypeMapping[beat?.beatId];
    const beatType = beat?.beatTypeId?.beatType;
    console.log('Beat type--->', beatType);
    console.log('BEAT ID for mapping:', beat?.id);

    this.tourPlanDtlVo.at(index).patchValue({
      beatId: { id: beatId },
      // planDetails: this.tourPlanDtlVo.at(index).get('userSelected')?.value
      //     ? this.tourPlanDtlVo.at(index).get('planDetails')?.value + '-' + beat?.beatName
      //     : beat?.beatName,

      // planDetails:
      //       this.tourPlanDtlVo.at(index).get('userSelected')?.value
      //      ? this.tourPlanDtlVo.at(index).get('planDetails')?.value + '-' + beat?.beatName
      //       :  beat?.beatName,
      planDetails: this.tourPlanDtlVo.at(index).get('userSelected')?.value
        ? this.tourPlanDtlVo.at(index).get('planDetails')?.value +
          '-' +
          beat?.beatId?.beatName +
          '-' +
          beatType
        : beatType
        ? beat?.beatId?.beatName + '-' + beatType
        : beat?.beatId.beatName,
      updateDetails: this.tourPlanDtlVo.at(index).get('userSelected')?.value
        ? this.tourPlanDtlVo.at(index).get('planDetails')?.value +
          '-' +
          beat?.beatId?.beatName +
          '-' +
          beatType
        : beatType
        ? beat?.beatId?.beatName + '-' + beatType
        : beat?.beatId.beatName, // Always concatenate beat and type
      beatTypeId: { id: beat?.beatTypeId?.id }, //? { id: beatType.id } : null,,,,, Auto-patch beat type if it exists
      beatTypeNameDisplay: beatType, //? beatType.fieldName : '' Display beat type
      soBeatTypeMapping: { id: beat.id },
      updateBeatTypeMapping: { id: beat?.id },
    });
    if (!beatType) {
      this.displayBeatTypeModal = index; // Open modal if no beat type is set
    }
    console.log('TourPlan Form Value', this.tourForm.value);
    this.displayBeatModal = '';
    this.modalController.dismiss('open-modal' + index);
    this.modalController.dismiss('beat-modal' + index);
  }

  onBeatTypeChange(index: number, event: any) {
    const selectedBeatType = event.detail.value;
    console.log('beat type object---> ', selectedBeatType);

    this.tourPlanDtlVo.at(index).patchValue({
      beatTypeId: { id: selectedBeatType?.id }, // Set the beat type ID
      beatTypeNameDisplay: selectedBeatType?.fieldName,

      planDetails:
        this.tourPlanDtlVo.at(index).get('planDetails')?.value !== ''
          ? this.tourPlanDtlVo.at(index).get('planDetails')?.value +
            '-' +
            selectedBeatType?.fieldName
          : selectedBeatType?.fieldName,
    });

    console.log(
      'Selected Beat Type:' + selectedBeatType?.fieldName + 'for index:' + index
    );
  }

  // @Output() exit: EventEmitter<any> = new EventEmitter();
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
      updateDetails: comments,
      userSelected: false,
      joinWorkUserId: null,
      beatId: null,
      beatTypeId: null,
      soBeatTypeMapping: null,
      updateBeatTypeMapping: null,
    });
    this.activityReason = '';

    // this.modalController.dismiss('open-modal-edit'+index);
    // this.exit.emit(true)
  }

  selectSrUser(index: any, user: any) {
    this.tourPlanDtlVo.at(index).patchValue({
      // planDetails: user?.fullName,
      joinWorkUserNameDisplay: user?.fullName,
      planDetails: this.tourPlanDtlVo.at(index).get('planDetails')?.value
        ? +'-' + user?.fullName
        : user?.fullName,
      updateDetails: this.tourPlanDtlVo.at(index).get('planDetails')?.value
        ? +'-' + user?.fullName
        : user?.fullName,
      userSelected: true,
      joinWorkUserId: { id: user?.id },
    });

    this.modalController.dismiss('open-modal' + index);
    this.modalController.dismiss('modal-sr-user' + index);
    this.displaySrUserModal = '';
    this.displayBeatModal = index;
    this.beatModal = 'open-modal-beat' + index;
  }

  formatDate(date: Date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    return year + '-' + month + '-' + day;
  }

  getDateArray(start: any, end: any) {
    var arr = new Array();
    var dt = new Date(start);
    while (dt <= end) {
      arr.push(this.formatDate(new Date(dt)));
      dt.setDate(dt.getDate() + 1);
    }
    return arr;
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
              this.router.navigate(['/main/tourplan/my-tourplan']);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }

  submitTourPlan() {
    const payload = this.tourForm.value;

    payload.planStatus = 'Approval Pending';
    console.log(this.tourForm.value);
    // return
    if (this.tourForm.valid) {
      this.loadingController
        .create({
          message: 'Loading...',
        })
        .then((loading: any) => {
          loading.present();
          this.tourService.saveTourPlan(payload).subscribe(
            (res: any) => {
              loading.dismiss();
              if (res.status === 200) {
                this.router.navigate(['main/tourplan/my-tourplan']);
              }
            },
            (error: any) => {
              loading.dismiss();
              console.log(error);
            }
          );
        });
    } else {
      console.log('Form Not Valid!!!');
    }
  }

  cancelTourPlan() {
    console.log('Cancelled Clicked!!!');
    this.alertController
      .create({
        // header: 'Store Check-Out',
        // subHeader: 'Enter information requested',
        message: 'Are you sure you want to Cancel?',
        buttons: [
          {
            text: 'Close',
            handler: (data: any) => {
              console.log('Canceled', data);
            },
          },
          {
            text: 'Ok',
            handler: async (data: any) => {
              this.callCancellApi();
              // .subscribe({});
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }

  callCancellApi() {
    const payload = {
      id: this.activateRoute.snapshot.params['id'],
      planStatus: 'Cancelled',
      remarks: '',
    };
    // let response$ : Observable<any>;
    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();
        this.tourService
          .updateTourPlanStatus(payload)
          ?.subscribe((res: any) => {
            loading.dismiss();
            this.router.navigate(['/main/tourplan/my-tourplan']);
          }),
          (error: any) => {
            loading.dismiss();
            console.log(error);
          };
      });

    return null;
  }

  fetchBeatType() {
    const payload = {
      fieldType: 'beatType',
    };
    return this.tourService.fetchDropdownList(payload)?.pipe(
      map((res: any) => {
        console.log(res);
        this.beatTypeArr = res?.data;
      })
    );
  }

  fetchBeatTypeMstBySoId() {
    return this.tourService
      .fetchActiveBeatMappingListSO(this.userDetails?.userId)
      ?.pipe(
        map((res: any) => {
          console.log(res);
          // this.beatTypeArr = res?.data;
          // this.populateBeats();
          // console.log(this.beatTypeArr);
          if (res?.data.length > 0) {
            // this.patchBeatTypeForm(res?.data);
            this.beatList = res?.data;
          }
        })
      );
  }

  onPlanBoxClick(index: number) {
    const planStatus = this.tourForm.get('planStatus')?.value;
    if (planStatus === 'Approval Pending') {
      return; // do nothing if not allowed
    }

    // Open your modal or do your action
    const modalId = 'open-modal-edit' + index;
    document.getElementById(modalId)?.click(); // OR open via controller
  }
}
