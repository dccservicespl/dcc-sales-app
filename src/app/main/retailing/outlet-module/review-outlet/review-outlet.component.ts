import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { RetailingService } from '../../service/retailing.service';
import { map } from 'rxjs';
import { LoadingController, Platform } from '@ionic/angular';
import { NavigationService } from 'src/app/shared/service/navigation.service';
import { HttpService } from 'src/app/shared/service/http.service';

@Component({
  selector: 'app-review-outlet',
  templateUrl: './review-outlet.component.html',
  styleUrls: ['./review-outlet.component.scss'],
})
export class ReviewOutletComponent implements OnInit {
  fromModule: string | null = null;
  basePath: string = '';
  outletForm!: FormGroup;
  outletTypeArr: any;
  outletCatArr: any;
  errMsgButton: string = '';
  errStatus: boolean = false;
  statesArr: any = [];
  userDtl: any;
  routerState: any;
  planDetails: any;
  beatId: any;
  constructor(
    private activateRoute: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private retailingService: RetailingService,
    public navigation: NavigationService,
    private httpService: HttpService,
    private platform: Platform,
    private loadingController: LoadingController
  ) {
    this.userDtl = JSON.parse(localStorage.getItem('userDetails') || '');
    this.platform.backButton.subscribe(() => {
      console.log('Back Button Pressed!!!');
    });
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    this.beatId = this.planDetails?.beatTypeMapiing?.beatId?.id;

    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }
  }

  ngOnInit() {
    console.log('in ngonInit...!!!');
    this.createOutletForm();
    this.fetchStatesArr().subscribe();
    this.fetchOutletType()?.subscribe();
    this.fetchOutletCategory()?.subscribe();

    this.patchOutletForm();
  }
  patchOutletForm() {
    this.routerState = this.router.getCurrentNavigation()?.extras.state;
    console.log('routerState-->> ', this.routerState);
    this.outletForm.patchValue({
      outletName: this.routerState['outletName'],
      address: this.routerState['address'],
      city: this.routerState['city'],
      regionName: this.routerState['regionName'],
      market: this.routerState['market'],
      competitor: this.routerState['competitor'],
      pin: this.routerState['pin'],
      ownerFullName: this.routerState['ownerFullName'],
      ownerContactNumber: this.routerState['ownerContactNumber'],
      ownerEmail: this.routerState['ownerEmail'],
      gstNumber: this.routerState['gstNumber'],
      latitude: this.routerState['latitude'],
      longitude: this.routerState['longitude'],
      outletTypeSo: this.routerState['outletTypeSo'],
      outletCategorySo: this.routerState['outletCategorySo'],
      beat: this.routerState['beat'],
      companyZone: this.routerState['companyZone'],
      createdBy: this.routerState['createdBy'],
      outletImg: this.routerState['outletImg'],
    });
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
      pin: [''],
      ownerFullName: ['', Validators.required],
      ownerContactNumber: ['', Validators.required],
      ownerEmail: [''],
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
      // const navigationExtras: NavigationExtras = {
      //   state: payload,
      // };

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

  submitOutleData() {
    this.createFormData();

    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then((loading: any) => {
        loading.present();
        this.httpService
          .fileUploadRequest('/api/so/outletSave', this.formData)
          .subscribe({
            next: (res: any) => {
              console.log('print outlet result-->', res);
              loading.dismiss();

              if (res.status === 200 && res.data) {
                localStorage.setItem('outlet', JSON.stringify(res.data));
                // this.router.navigate(['main/retailing/outlet-list', this.outletForm.value?.beat]);
                const outletId = res.data.id; // Extract the newly saved outlet ID
                // this.router.navigate([
                //   '/main/retailing/outlet-dashboard',
                //   res.data.id,
                // ]);
                this.router.navigate(
                  [`${this.basePath}/outlet-dashboard`, res.data.id],
                  {
                    queryParams: { from: this.fromModule }
                  }
                );
              }
            },
            error: (err: any) => {
              console.log(err);
              loading.dismiss();
            },
          });
      });
  }

  formData = new FormData();
  createFormData() {
    this.formData.append('outletName', this.routerState['outletName']),
      this.formData.append('address', this.routerState['address']),
      this.formData.append('city', this.routerState['city']),
      this.formData.append('regionName', this.routerState['regionName']),
      this.formData.append('market', this.routerState['market']),
      // this.formData.append('competitor', this.routerState['competitor']),
      this.formData.append('pin', this.routerState['pin']),
      this.formData.append('ownerFullName', this.routerState['ownerFullName']),
      this.formData.append(
        'ownerContactNumber',
        this.routerState['ownerContactNumber']
      ),
      this.formData.append('ownerEmail', this.routerState['ownerEmail']),
      this.formData.append('gstNumber', this.routerState['gstNumber']),
      this.formData.append('latitude', this.routerState['latitude']),
      this.formData.append('longitude', this.routerState['longitude']),
      this.formData.append('outletTypeSo', this.routerState['outletTypeSo']),
      this.formData.append(
        'outletCategorySo',
        this.routerState['outletCategorySo']
      ),
      this.formData.append('beat', this.routerState['beat']),
      this.formData.append('companyZone', this.routerState['companyZone']),
      this.formData.append('createdBy', this.routerState['createdBy']),
      this.formData.append('outletImg', this.routerState['outletImg']);
  }

  limitInputLength(event: any) {
    if (event.target.value.length >= 6) {
      event.preventDefault();
      return;
    }
  }
}
