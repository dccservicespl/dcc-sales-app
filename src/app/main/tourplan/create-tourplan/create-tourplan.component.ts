import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { TourService } from '../service/tour.service';
import { debounceTime, map } from 'rxjs';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DatePipe } from '@angular/common';
import {
  AlertController,
  LoadingController,
  ModalController,
  Platform,
  ToastController,
} from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-tourplan',
  templateUrl: './create-tourplan.component.html',
  styleUrls: ['./create-tourplan.component.scss'],
  providers: [DatePipe],
})
export class CreateTourplanComponent implements OnInit {
  displayDateInput = true;
  minDate: Date | undefined;
  maxDate: Date | undefined;

  selectedMinDate: any = null;
  selectedMaxDate: any = null;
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
  displayBeatTypeModal: any = '';
  srUserList: any;
  showValidationMessage: boolean = false;
  currDate: any = null;
  beatTypeArr: any;
  TotalDays: any;

  minSelectableDate: any = null;
  maxSelectableDate!: any;

  beatTypeMapping: { [beatId: string]: any } = {};

  constructor(
    private tourService: TourService,
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private alertController: AlertController,
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private platform: Platform,
    private toastController: ToastController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.minDate = new Date();
    this.currDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    this.minSelectableDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd');

    const sixtyDaysFromToday = this.minDate.setDate(
      this.minDate.getDate() + 60
    );
    this.maxDate = new Date(sixtyDaysFromToday);
    console.log(new Date(sixtyDaysFromToday));

    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });
  }

  ionViewDidEnter() {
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
    this.addTourPlanDetails('', '');
    this.patchSelectedDateRangeData('', '');
    // this.fetchBeatList()?.subscribe();
    this.fetchSrUserList()?.subscribe();
    this.fetchBeatType()?.subscribe();
    this.fetchTotalDays();
    this.fetchBeatTypeMstBySoId().subscribe();
    this.setMinMaxDateRange();
    //  console.log('Date Array-->> ', this.getDateArray(new Date('2024-05-07'), new Date('2024-06-05')));

    this.tourForm.valueChanges
      .pipe(debounceTime(1000))
      .subscribe((values: any) => {
        // this.autoSave(values);
      });
  }
  autoSave(valuesChangesData: any) {
    // console.log('valuesChangesData--->> ', valuesChangesData);
    // if(valuesChangesData?.soId !== null &&
    //    valuesChangesData?.tourPlanDtlVo.length > 0){
    //   localStorage.setItem('savedTourPlanData', JSON.stringify(valuesChangesData));
    //   this.presentToast('Data drafted successfully.');
    // }
  }

  getDateRange(event: any) {
    console.log('Curr Date', this.currDate);

    console.log('date-->', this.rangeDates, event);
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
        if (this.selectedMinDate < this.currDate) {
          this.alertController
            .create({
              message:
                'Tour Plan can not be create on Previous Date or Same Date',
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
          const selectedDateRangeSize = this.getDateArray(
            new Date(this.selectedMinDate),
            new Date(this.selectedMaxDate)
          );
          if (selectedDateRangeSize.length < +this.TotalDays) {
            this.alertController
              .create({
                message: `Please select minimum ${this.TotalDays} days date range!`,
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
  }

  setMinMaxDateRange() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth();
    const year = today.getFullYear();

    this.minSelectableDate = this.datePipe.transform(today, 'yyyy-MM-dd');

    if (day < 25) {
      // Allow only current month
      const lastDayOfThisMonth = new Date(year, month + 1, 0);
      this.maxSelectableDate = this.datePipe.transform(
        lastDayOfThisMonth,
        'yyyy-MM-dd'
      )!;
    } else {
      // Allow into next month
      const lastDayOfNextMonth = new Date(year, month + 2, 0);
      this.maxSelectableDate = this.datePipe.transform(
        lastDayOfNextMonth,
        'yyyy-MM-dd'
      )!;
    }

    console.log(
      'Allowed date range:',
      this.minSelectableDate,
      'to',
      this.maxSelectableDate
    );
  }

  createTourForm() {
    this.tourForm = this.fb.group({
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
    console.log('planDate-->', planDate);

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
      map((res: any) => { })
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
      map((res: any) => { })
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

    // // Tour Details Patch Code -->>
    // for (let index = 0; index < staeRangeArr.length; index++) {
    //   this.tourPlanDtlVo.push(this.addTourPlanDetails(staeRangeArr[index]))

    // }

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
    console.log('Beat Type--->', beat);

    // console.log("tour plan detailsVo ----> ", this.tourPlanDtlVo);
    // console.log('userName-->> ', this.tourPlanDtlVo.at(index).get('joinWorkUserId')?.value);

    // this.tourPlanDtlVo.at(index).patchValue({
    //   joinWorkUserId: this.tourPlanDtlVo.at(index).get('userSelected')?.value
    //     ? this.tourPlanDtlVo.at(index).get('joinWorkUserId')?.value
    //     : null,
    //   beatId: { id: beat?.beatId },
    //   planDetails:
    //         this.tourPlanDtlVo.at(index).get('userSelected')?.value
    //       ? this.tourPlanDtlVo.at(index).get('planDetails')?.value + '-' + beat?.beatName
    //        :  beat?.beatName,
    // });
    // this.modalController.dismiss('open-modal'+index);
    // this.modalController.dismiss('beat-modal'+index);
    // this.displayBeatModal = '';
    // this.displayBeatTypeModal = index;

    const beatId = beat?.beatId?.id;
    // const beatType = this.beatTypeMapping[beat?.beatId];
    const beatType = beat?.beatTypeId?.beatType;
    console.log('Beat type--->', beatType);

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
      soBeatTypeMapping: { id: beat?.id },
      updateBeatTypeMapping: { id: beat?.id },
    });
    if (!beatType) {
      this.displayBeatTypeModal = index; // Open modal if no beat type is set
    }
    console.log('Tour plan dtl--> ', this.tourPlanDtlVo);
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
      updateDetails: comments,
      userSelected: false,
      joinWorkUserId: null,
      beatId: null,
      beatTypeId: null,
      soBeatTypeMapping: null,
      updateBeatTypeMapping: null,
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
    console.log('tour plan detailsVo user ----> ', this.tourPlanDtlVo);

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
        message:
          'Are you sure you want to Exit? Your Data will be saved for Draft.',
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

    let hasMissingActivity = false;
    console.log(this.tourForm.value);
    // Check each tourPlanDtl row
    this.tourPlanDtlVo.controls.forEach((ctrl) => {
      const isMissing = !ctrl.get('tourPlanActivityName')?.value;
      ctrl.patchValue({ missingActivity: isMissing }, { emitEvent: false });
      if (isMissing) {
        hasMissingActivity = true;
      }
    });

    // Show toast if any missing
    if (hasMissingActivity) {
      this.showToast1(); // Your toast: "Please Fill up All Fields."
      return;
    }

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
                localStorage.removeItem('savedTourPlanData');
                this.router.navigate(['main/tourplan/my-tourplan']);
              }
            },
            (error: any) => {
              loading.dismiss();
              if (error?.error?.status === 406) {
                this.presentToast(error?.error?.message);
              } else {
                this.presentToast('Something went wrong. Please try again.');
              }
              console.error(error);
            }
          );
        });
    } else {
      console.log('Form Not Valid!!!');
    }
  }

  areBothColumnsFilled(tourPlan: any): boolean {
    return tourPlan?.tourPlanActivityName && tourPlan?.planDetails;
  }

  // getColorForActivity(activityName: string): string {
  //   switch (activityName) {
  //     case 'Retailing':
  //       return 'plan1'; // Replace with the actual color value
  //     case 'Leave':
  //       return 'plan4'; // Replace with the actual color value
  //     case 'Holiday':
  //       return 'plan8'; // Replace with the actual color value
  //     case 'Weekly Off':
  //       return 'plan9'; // Replace with the actual color value
  //     case 'Distributor Search':
  //       return 'plan5'; // Replace with the actual color value
  //     case 'Head Office Visit':
  //       return 'plan6'; // Replace with the actual color value
  //     case 'Meeting':
  //       return 'plan7'; // Replace with the actual color value
  //     case 'Joint Working':
  //       return 'plan3'; // Replace with the actual color value
  //     case 'Distributor Visit':
  //       return 'plan2'; // Replace with the actual color value
  //     default:
  //       return 'defaultColor'; // Default color if no match found
  //   }
  // }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 2500,
      position: 'top',
    });

    await toast.present();
  }

  showToast1() {
    this.presentToast('Please Fill up All Fields.');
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

  fetchTotalDays() {
    this.tourService
      .fetchTotalTourplan()
      ?.pipe(
        map((res: any) => {
          if (res?.status === 200) {
            console.log(res?.data);
            this.TotalDays = res?.data?.noOfDays;
            console.log('check data---->', this.TotalDays);

            // return this.TotalDays;
          }
          // return [];
        })
      )
      .subscribe({});
    // return response$;
  }

  selectBeatType(index: any, type: any) {
    const beatId = this.tourPlanDtlVo.at(index).get('beatId')?.value?.id;

    if (beatId) {
      this.beatTypeMapping[beatId] = type; // Store selected beat type for this beat
    }
    // this.tourPlanDtlVo.at(index).patchValue({
    //   beatTypeId:{id:type?.id},
    //   beatTypeNameDisplay : type?.fieldName,
    //   planDetails : this.tourPlanDtlVo.at(index).get('planDetails')?.value + '-' + type.fieldName ,
    // });
    // this.modalController.dismiss('open-modal'+index);

    this.tourPlanDtlVo.controls.forEach((control) => {
      if (control.get('beatId')?.value?.id === beatId) {
        control.patchValue({
          beatTypeId: { id: type?.id },
          beatTypeNameDisplay: type?.fieldName,
          planDetails: control.get('planDetails')?.value + '-' + type.fieldName,
          updateDetails:
            control.get('planDetails')?.value + '-' + type.fieldName,
        });
      }
    });
    console.log('seelct beat type--> ', this.tourPlanDtlVo);

    this.modalController.dismiss('open-modal' + index);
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
  patchBeatTypeForm(beatTypeDtl: any) { }
  stringToDate(dateStr: string): Date {
    return new Date(dateStr + 'T00:00:00');
  }
}
