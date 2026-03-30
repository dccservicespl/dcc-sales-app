/* eslint-disable @angular-eslint/use-lifecycle-interface */
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { GoogleMap } from '@capacitor/google-maps';
import { GOOGLE_API_KEY } from 'src/app/shared/constants/constants';
import { RefreshService } from 'src/app/shared/service/refresh.service';
import { AlertController, LoadingController, Platform } from '@ionic/angular';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';
import { AttendanceService } from '../../attendance/service/attendance.service';
import { DatePipe } from '@angular/common';
import { RetailingService } from '../service/retailing.service';

@Component({
  selector: 'app-begin-visit-map',
  templateUrl: './begin-visit-map.component.html',
  styleUrls: ['./begin-visit-map.component.scss'],
  providers: [DatePipe],
})
export class BeginVisitMapComponent {
  coordinates: any;
  outletLatitude: any;
  outletLongitude: any;
  currLocLatitude: any;
  currLocLongitude: any;
  markerId!: string;
  circleMapId!: string[];
  disableNextButt: boolean = true;
  distance: any;
  mapReady = false;
  procceedButton: boolean = false;
  locationAccuracy: any;
  outlet: any;

  startTimeActivity: any;
  userDetails: any;
  outlet1: any;
  beatId: any;
  planDetails: any;

  constructor(
    private attendanceService: AttendanceService,
    private retailService: RetailingService,
    private refreshService: RefreshService,
    private loadingController: LoadingController,
    private router: Router,
    private alertController: AlertController,
    private androidPermissions: AndroidPermissions,
    private activatedRoute: ActivatedRoute,
    private datePipe: DatePipe,
    private platform: Platform
  ) {
    // this.fetchOutlets();

    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.outlet1 = JSON.parse(localStorage.getItem('outlet') || '');
    // this.beatId = JSON.parse(localStorage.getItem('beatId') || '');
    const storedPlan = localStorage.getItem('tourPlanDtlId');
    this.planDetails = storedPlan ? JSON.parse(storedPlan) : null;
    this.beatId = this.planDetails?.beatTypeMapiing?.beatId?.id;
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');

    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });
  }

  outletsArr: any;
  customActionSheetOptions = {
    header: 'Outlets',
    subHeader: 'Select your outlet',
  };

  @ViewChild('map') mapRef!: ElementRef;
  newMap!: GoogleMap;
  center: any = {
    lat: 0,
    lng: 0,
  };

  initialMapLoad: boolean = true;

  outletName: any;
  // ngOnInit() {
  // }
  fetchOutlets() {
    this.attendanceService.fetchuserDetails()?.subscribe({
      next: (res: any) => {
        console.log(res);
        this.outletsArr = res.data?.assotiateOutletList;
        this.handleChange(this.outlet.id);
      },
      error: (err: any) => { },
    });
    let userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    // this.outletsArr = userDetails?.assotiateOutletList;
    // this.handleChange(this.outletsArr[0].outlet);
  }

  async handleChange(event: any) {
    console.log(event);
    this.outletName = this.outlet.fullName;
    this.outletLatitude = this.outlet.latitude;
    this.outletLongitude = this.outlet.longitude;

    // this.outletLatitude = null;
    // this.outletLongitude = null;
  }

  async printCurrentPosition() {
    try {
      this.coordinates = await Geolocation.getCurrentPosition({
        maximumAge: 3000,
        enableHighAccuracy: true,
      });
      console.log('Current position:', this.coordinates?.coords);
      this.locationAccuracy = this.coordinates?.coords;
      this.currLocLatitude = this.coordinates?.coords?.latitude;
      this.currLocLongitude = this.coordinates?.coords?.longitude;

      this.center.lat = +this.currLocLatitude;
      this.center.lng = +this.currLocLongitude;
    } catch (error) {
      console.error('Error getting current location:', error);
    }

    // this.center.lat = 22.362547
    // this.center.lng = 87.504532

    //   // setTimeout(() => {
    //   // await this.createMap();
    //   // }, 1000);
  }

  async createMap() {
    // this.center
    await this.printCurrentPosition();
    this.newMap = await GoogleMap.create({
      id: 'my-map-order', // Unique identifier for this map instance
      element: this.mapRef.nativeElement, // reference to the capacitor-google-map element
      apiKey: GOOGLE_API_KEY, // Your Google Maps API Key
      config: {
        center: this.center,
        // center: {
        //   lat:  this.coordinates?.coords?.latitude,
        //   lng:  this.coordinates?.coords?.longitude
        // },
        zoom: 15, // The initial zoom level to be rendered by the map
      },
    });

    // await this.newMap.enableCurrentLocation(true);
    await this.newMap.setCamera({
      coordinate: this.center,
    });

    await this.addMarker(this.center.lat, this.center.lng);
    await this.addCircle(this.center);
  }
  getCenter() {
    this.center.lat = +this.currLocLatitude;
    this.center.lng = +this.currLocLongitude;

    return this.center;
  }

  async addMarker(lat: any, lng: any) {
    this.markerId = await this.newMap.addMarker({
      coordinate: {
        lat: lat,
        lng: lng,
      },
      title: 'Your Location',
    });
  }

  async addCircle(center: any) {
    // Add circle
    this.circleMapId = await this.newMap.addCircles([
      {
        // 'radius': 200,
        // 'strokeColor' : '#AA00FF',
        // 'strokeWidth': 5,
        // 'fillColor' : '#880000'
        center: center,
        fillColor: '#88c2eb',
        radius: 200,
        fillOpacity: 0.3,
        strokeColor: '#63afe6',
        strokeWeight: 1,
        geodesic: true,
        clickable: false,
      },
    ]);

    let centers = this.newMap;
    console.log(centers);

    // this.disableNextButt = false;
  }

  refresh() {
    this.refreshService.setRefresh(true);
  }

  async nextButtonEvent() {
    // this.router.navigate(['/users/attendance/add-attendance'])
    // return
    // awathis.printCurrentPosition();
    // await this.newMap.removeMarker('my-map');
    // await this.newMap.removeCircles(['my-map']);

    this.loadingController
      .create({
        message: 'Loading...',
      })
      .then(async (loading: any) => {
        loading.present();
        await this.createMap().then((res: any) => {
          // console.log('this.outletsArr[0].outlet?.latitude--> ', this.outletsArr[0].outlet?.latitude, this.outletsArr[0].outlet?.longitude);
          // return;
          if (
            this.outletsArr[0].outlet?.latitude != null &&
            this.outletsArr[0].outlet?.longitude != null
          ) {
            const checkDistance = this.checkDistance(
              +this.center.lat,
              +this.center.lng,
              +this.outletLatitude,
              +this.outletLongitude
            );
            console.log('checkDistance-> ', checkDistance);
            if (+checkDistance * 1000 > 200) {
              loading.dismiss();
              this.presentAlert();
            } else {
              loading.dismiss();
              // localStorage.removeItem('outletLat');
              // localStorage.removeItem('outletLong');
              localStorage.setItem('outletLat', '');
              localStorage.setItem('outletLong', '');
              this.router.navigate(['/users/attendance/add-attendance']);
            }
          } else {
            console.log('Lat Long NULL-->> ');

            localStorage.setItem(
              'outletLat',
              JSON.stringify(this.currLocLatitude)
            );
            localStorage.setItem(
              'outletLong',
              JSON.stringify(this.currLocLongitude)
            );
            loading.dismiss();
            this.router.navigate(['/users/attendance/add-attendance']);
          }
        });
      });

    // setTimeout(() => {

    //   }, 2000);

    // this.router.navigate(['/users/attendance/add-attendance'])
  }

  // /"@capacitor/filesystem": "^5.0.5",

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'You are not at Store!',
      // subHeader: 'Important message',
      message:
        'You are not allowed to work in store. You should be with in 200 meters radius of the shop.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  // (Haversine formula)
  checkDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    console.log(lat1, lat2, lon1, lon2);

    const r = 6371; // km
    const p = Math.PI / 180;

    const a =
      0.5 -
      Math.cos((lat2 - lat1) * p) / 2 +
      (Math.cos(lat1 * p) *
        Math.cos(lat2 * p) *
        (1 - Math.cos((lon2 - lon1) * p))) /
      2;
    console.log(a);

    return 2 * r * Math.asin(Math.sqrt(a));
  }

  // ngAfterViewInit(){
  //   this.printCurrentPosition();
  //   setTimeout(() => {
  //     this.createMap()
  //   }, 1000);

  // }

  //CheckDevice Location on or Not

  chckAppGpsPermission() {
    this.androidPermissions
      .checkPermission(
        this.androidPermissions.PERMISSION.ACCESS_COARSE_LOCATION
      )
      .then(
        (result) => {
          // console.log('result-->> ', result);

          if (result.hasPermission) {
            this.requestToSwitchOnGPS();
          } else {
            this.askGPSPermission();
          }
        },
        (err) => {
          console.log(err);

          // alert(err);
        }
      );
  }

  async askGPSPermission() {
    const stat = await this.attendanceService.enableLocation();
    if (stat) {
    } else {
      this.androidPermissions
        .requestPermission(
          this.androidPermissions.PERMISSION.ACCESS_COARSE_LOCATION
        )
        .then(
          () => {
            this.requestToSwitchOnGPS();
          },
          (error) => {
            // alert(error);
          }
        );
    }
    // this.locationAccuracy.canRequest().then((canRequest: boolean) => {
    //   if (canRequest) {
    //   } else {
    //     this.androidPermissions
    //       .requestPermission(
    //         this.androidPermissions.PERMISSION.ACCESS_COARSE_LOCATION
    //       )
    //       .then(
    //         () => {
    //           this.requestToSwitchOnGPS();
    //         },
    //         (error) => {
    //           alert(error);
    //         }
    //       );
    //   }
    // });
  }

  async requestToSwitchOnGPS() {
    // this.locationAccuracy.request(this.locationAccuracy.REQUEST_PRIORITY_HIGH_ACCURACY)
    //   .then(
    //     () => {
    //       this.getLocationAccCords();
    //     },
    //     (error:any) => alert(JSON.stringify(error))
    //   );
    const stat = await this.attendanceService.enableLocation();
    if (stat) {
      this.createMap().then(() => {
        console.log('map is created!!!'), (this.mapReady = true);
        this.disableNextButt = false;
      });
    }
  }

  async callCurrentLoc() {
    // this.printCurrentPosition();
    // const status = await this.requestGeoPermissions();
    // console.log(status);
    //     if(status?.location == 'granted') {
    //       const stat = await this.attendanceService.enableLocation();
    //       if(stat) {
    //         this.createMap().then(
    //           () => (console.log('map is created!!!'), (this.mapReady = true))
    //         );
    //       }
    //     }
    // this.chckAppGpsPermission();
    // this.ngOnDestroy();
    // this.newMap.destroy().then((res:any)=>{
    //   this.ngAfterViewInit()
    // }
    // );
    console.log('Button clicked');
    this.printCurrentPosition().then((res) => {
      this.createMap();
    });
  }

  ngOnDestroy() {
    this.destroyMap();
    this.mapReady = false;
  }

  destroyMap() {
    try {
      this.newMap.destroy().then(() => console.log('Map destroyed'));
    } catch (error) {
      console.error('Error destroying the map:', error);
    }
  }

  ionViewDidEnter() {
    // this.fetchOutlets();
    localStorage.setItem(
      'startTimeStamp',
      JSON.stringify(new Date().toISOString())
    );
    this.checkCurrentLocation();
  }
  async requestGeoPermissions() {
    return await Geolocation.requestPermissions()
      .then((status) => {
        console.log(status);

        return status;
      })
      .catch((e) => {
        throw e;
      });
  }

  async ngAfterViewInit() {
    await this.chckAppGpsPermission();
    // const status = await this.requestGeoPermissions();
    // console.log(status);
    //     if(status?.location == 'granted') {
    //       const stat = await this.attendanceService.enableLocation();
    //       if(stat) {
    //         this.createMap().then(
    //           () => (console.log('map is created!!!'), (this.mapReady = true))
    //         );
    //       }
    //     }
  }

  ionViewWillEnter() {
    if (!this.mapReady) {
      console.log('map is creating for the second');
      this.createMap().then(() => {
        console.log('map is created!!!'), (this.mapReady = true);
        this.disableNextButt = false;
      });
      // this.mapReady = true;
    }
  }

  ionViewWillLeave() {
    // this.destroyMap();
    // this.mapReady = false;
  }

  async checkCurrentLocation() {
    console.log('outlet latitude', this.outlet.latitude);
    console.log('outlet longitude', this.outlet.longitude);

    await this.printCurrentPosition();
    this.distance = this.checkDistance(
      this.currLocLatitude,
      this.currLocLongitude,
      this.outlet.latitude,
      this.outlet.longitude
    );

    console.log('distance in meters', this.distance * 1000);
    if (this.distance * 1000 > 200) {
      this.procceedButton = false;
    } else {
      // this.goDistributorPage();
      this.procceedButton = true;
    }
  }

  goDistributorPage() {
    const payload = {
      outletdistance: (this.distance * 1000).toFixed(2),
      orderType: 'Physical Visit',
    };

    const navigationExtras: NavigationExtras = {
      state: payload,
    };

    console.log('Payload-->> ', navigationExtras);

    // setTimeout(() => {
    this.router.navigate(
      ['/main/joint-work/distributor-list'],
      navigationExtras
    );
    // }, 1000);
  }

  async goToBackPage() {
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
              this.saveActivity();
              this.router.navigate([
                '/main/joint-work/outlet-dashboard',
                this.outlet?.id,
              ]);
            },
          },
        ],
      })
      .then((res: any) => {
        res.present();
      });
  }

  saveActivity() {
    const tourPlanDtlId: any = localStorage.getItem('tourPlanDtlId');
    this.startTimeActivity = JSON.parse(
      localStorage.getItem('startTimeStamp') || ''
    );
    const payloadFinal = {
      systemRemarks: 'Distance from outlet is: ' + this.distance + ' m',
      activityDate: new Date(),
      startTimeDate: this.startTimeActivity,
      endTimeDate: new Date().toISOString(),
      dailyActivityId: { id: 2 },
      // soBeatTypeMapping : {
      //   id: +tourPlanDtlId,
      // },
      tourPlanDtlId:
        tourPlanDtlId !== '' || tourPlanDtlId !== null
          ? { id: +tourPlanDtlId }
          : null,
      soId: {
        id: this.userDetails?.userId,
      },
      beatId: this.beatId,
      outletId: this.outlet1?.id,
    };
    // }
    console.log('payload', payloadFinal);

    // payload.dailyActivityId = {"id": this.routerState['orderType'] === 'Physical Visit' ? 1 : 7}
    // return
    if (payloadFinal) {
      this.retailService.saveSoActivity(payloadFinal).subscribe((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          localStorage.setItem('outletActivity', '');
          localStorage.removeItem('startTimeStamp');
          // this.presentToast(
          //   `Your order entry saved successfully.`
          // );
          // this.grandTotal = 0;
          // this.totalQuantity = 0;
          // this.productForm.reset();
          // this.router.navigate([`main/retailing/outlet-dashboard/${this.outlet1.id}`])
        }
      }),
        (err: any) => {
          console.log(err);
        };
    }
  }
}
