import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { RetailingService } from '../../service/retailing.service';
import { map } from 'rxjs';
import { AlertController, Platform } from '@ionic/angular';
import { NavigationService } from 'src/app/shared/service/navigation.service';

@Component({
  selector: 'app-create-outlet',
  templateUrl: './create-outlet.component.html',
  styleUrls: ['./create-outlet.component.scss'],
})
export class CreateOutletComponent implements OnInit {
  fromModule: string | null = null;
  basePath: string = '';
  outletForm!: FormGroup;
  beatArr: any = [];
  outletTypeArr: any;
  outletCatArr: any;
  errMsgButton: string = '';
  errStatus: boolean = false;
  statesArr: any = [];
  userDtl: any;
  planDetails: any;
  beatId: any;
  constructor(
    private activateRoute: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private retailingService: RetailingService,
    public navigation: NavigationService,
    private platform: Platform,
    private alertController: AlertController
  ) {
    this.userDtl = JSON.parse(localStorage.getItem('userDetails') || '');
    // this.platform.backButton.subscribe(() => {
    //   console.log('Back Button Pressed!!!');

    // });
    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    this.beatId = this.outletCatArr;

    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from') || 'jointWork';

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }

    console.log(this.fromModule, 'abc');

  }

  ngOnInit() {
    console.log('in ngonInit...!!!');
    this.createOutletForm();
    this.fetchStatesArr().subscribe();
    this.fetchOutletType()?.subscribe();
    this.fetchOutletCategory()?.subscribe();
    this.fetchBeat()?.subscribe();
  }

  // ngOnDestroy(){
  //   //Called once, before the instance is destroyed.
  //   //Add 'implements OnDestroy' to the class.
  //   this.goToBackPage()

  // }
  fetchBeat() {
    this.beatArr = [];
    return this.retailingService.fetchBeatList(this.userDtl.userId)?.pipe(
      map((res: any) => {
        this.beatArr = res?.data;
        console.log(this.beatArr, 'beatArr');

      })
    );
  }

  fetchStatesArr() {
    this.statesArr = [];
    return this.retailingService.fetchStates()?.pipe(
      map((res: any) => {
        console.log(res);
        this.statesArr = res;
      })
    );
  }
  fetchOutletType() {
    const payload = {
      fieldType: 'outletType',
    };
    return this.retailingService.fetchDropdownList(payload)?.pipe(
      map((res: any) => {
        console.log(res);
        this.outletTypeArr = res?.data;
      })
    );
  }

  fetchOutletCategory() {
    const payload = {
      fieldType: 'outletCat',
    };
    return this.retailingService.fetchDropdownList(payload)?.pipe(
      map((res: any) => {
        console.log(res);
        this.outletCatArr = res?.data;
      })
    );
  }

  createOutletForm() {
    this.outletForm = this.fb.group({
      outletName: ['', Validators.required],
      address: ['', Validators.required],
      city: [''],
      regionName: ['', Validators.required],
      market: ['', Validators.required],
      competitor: [''],
      pin: ['', [Validators.minLength(6), Validators.maxLength(6)]],
      ownerFullName: ['', Validators.required],
      ownerContactNumber: ['', Validators.required],
      ownerEmail: ['', Validators.email],
      gstNumber: [''],
      latitude: [''],
      longitude: [''],
      outletTypeSo: ['', Validators.required],
      outletCategorySo: ['', Validators.required],
      beat: [this.beatId || ''],
      companyZone: [''],
      createdBy: [''],
      outletImg: [''],
    });
  }

  goToMapPage() {
    const payload = this.outletForm.value;
    payload.companyZone = this.userDtl?.zoneId;
    payload.createdBy = this.userDtl?.userId;
    console.log('payload-->> ', payload);
    if (this.outletForm.valid) {
      this.errStatus = false;
      const navigationExtras: NavigationExtras = {
        state: payload,
      };

      // this.router.navigate(
      //   ['main/retailing/outlet/add-outlet/outlet-location'],
      //   navigationExtras
      // );
      this.router.navigate(
        [`${this.basePath}/outlet/add-outlet/outlet-location`],
        {
          state: payload,
          queryParams: { from: this.fromModule }
        }
      );
    } else {
      this.errStatus = true;
      this.errMsgButton = 'Please fill the required fileds!';
    }
  }

  // limitInputLength(event:any){
  //   if(event.target.value.length>=6) {
  //     event.preventDefault();
  //     return;
  // }
  // }

  // limitInputLength(event: any, maxLength: number): void {
  //   const inputValue = event.target.value;
  //   const currentLength = inputValue.length;

  //   if (currentLength >= maxLength) {
  //     event.preventDefault();
  //     return;
  //   }

  //   if (event.target.formControlName === 'ownerContactNumber' && currentLength >= 10) {
  //     event.preventDefault();
  //     return;
  //   }

  // }

  // limitInputLength(event: any, maxLength: number): void {
  //   const inputValue = event.target.value;
  //   const currentLength = inputValue.length;

  //   if (currentLength >= maxLength) {
  //     event.preventDefault();
  //   }

  //   if (event.target.formControlName === 'ownerContactNumber' && currentLength >= 10) {
  //     event.preventDefault();
  //   }
  // }
  limitInputLength(event: KeyboardEvent, maxLength: number): void {
    const input = event.target as HTMLInputElement;

    // Prevent input if max length is reached (allow Backspace)
    if (input.value.length >= maxLength && event.key !== 'Backspace') {
      event.preventDefault();
    }
  }

  validatePinInput(event: KeyboardEvent, maxLength: number): void {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
      return;
    }

    // Prevent input beyond maxlength (except backspace)
    if (input.value.length >= maxLength && event.key !== 'Backspace') {
      event.preventDefault();
    }
  }

  preventSpaces(event: KeyboardEvent): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement.value.length === 0 && event.key === ' ') {
      event.preventDefault();
    }
  }

  async goToBackPage() {
    this.alertController
      .create({
        // header: 'Store Check-Out',
        // subHeader: 'Enter information requested',
        message: 'Are you sure Exit? Your Data will be lost!',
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
              // this.router.navigate([
              //   '/main/retailing/outlet-list',
              //   localStorage.getItem('beatId'),
              // ]);

              this.router.navigate(
                [
                  `${this.basePath}/outlet-list`,
                  localStorage.getItem('beatId'),
                ],
                {
                  queryParams: { from: this.fromModule },
                }
              );
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }
  goback() {
    this.goToBackPage();
  }
}
