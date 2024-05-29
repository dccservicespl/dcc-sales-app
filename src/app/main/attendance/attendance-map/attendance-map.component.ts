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
import { AlertController, LoadingController } from '@ionic/angular';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';
import { AttendanceService } from '../service/attendance.service';

@Component({
  selector: 'app-attendance-map',
  templateUrl: './attendance-map.component.html',
  styleUrls: ['./attendance-map.component.scss']
})
export class AttendanceMapComponent  implements  AfterViewInit, OnDestroy {
  coordinates: any;
  outletLatitude: any;
  outletLongitude: any;
  currLocLatitude: any;
  currLocLongitude: any;
  markerId!: string;
  circleMapId!: string[];
  disableNextButton: boolean = true;
  distance: any;
  locationAccuracy: any;
  outlet:any;

  mapReady = false;

  outletName1:any
  outletId:any
  outletLatitude1:any
  outletLongitude1:any

  outletsArr: any;
  customActionSheetOptions = {
    header: 'Outlets',
    subHeader: 'Select your outlet',
  };
  initialMapLoad: boolean = true;

  outletName: any;

  constructor(
    private attendanceService: AttendanceService,
    private refreshService: RefreshService,
    private loadingController: LoadingController,
    private router: Router,
    private alertController: AlertController,
    private androidPermissions: AndroidPermissions,
    private activatedRoute: ActivatedRoute
  ) {
    this.fetchOutlets();
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');
  }

 

  @ViewChild('map') mapRef!: ElementRef;
  newMap!: GoogleMap;
  center: any = {
    lat: 0,
    lng: 0,
  };

 
  // ngOnInit() {
  // }
  fetchOutlets() {
    this.attendanceService.fetchuserDetails()?.subscribe({
      next: (res: any) => {
        console.log(res);
        this.outletsArr = res.data?.assotiateOutletList;
        this.handleChange(this.outletId);
      },
      error: (err: any) => {},
    });
    let userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    // this.outletsArr = userDetails?.assotiateOutletList;
    // this.handleChange(this.outletsArr[0].outlet);
  }

  async handleChange(event: any) {
    console.log(event);
    this.outletName = 'DCC';
    this.outletLatitude = this.activatedRoute.snapshot.params['latitude'];
    this.outletLongitude = this.activatedRoute.snapshot.params['longitude'];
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
      id: 'my-map-attendance', // Unique identifier for this map instance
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
    console.log("click refresh");
    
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
    console.log('distance result:', a);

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
        this.disableNextButton = false;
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
    console.log("Button clicked");
    this.printCurrentPosition().then((res) => {
      this.createMap();
    });
  }

  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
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
    this.checkCurrentLocation();
  this.outletName1= this.outlet.outletName
  this.outletLatitude1=this.outlet.latitude
  this.outletId=this.outlet.id
  this.outletLongitude1=this.outlet.longitude
  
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
        this.disableNextButton = false;
      });
      // this.mapReady = true;
    }
  }

  ionViewWillLeave() {
    this.destroyMap();
    this.mapReady = false;
  }

  // method written by tanmoy
  calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Radius of the earth in kilometers
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    console.log('distance result:', a);
    const dMeters = d * 1000; // Convert to meters
    return d;
  }

  deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  // written by tanmoy
  async checkCurrentLocation() {
    await this.printCurrentPosition();
    this.distance = this.checkDistance(
      this.currLocLatitude,
      this.currLocLongitude,
      this.outletLatitude1,
      this.outletLongitude1
    );

    console.log("distance in meters", this.distance*1000);
    if(this.distance*1000 > 200){
      console.log('> 200');
      this.disableNextButton = false;
    }
    else{
      console.log('<= 200');
      this.disableNextButton = true;
    }
  }

  goToSelfiePage(){
    const payload = {
      distance: (this.distance * 1000).toFixed(2)
    }
    const navigationExtras : NavigationExtras = {
      state : payload
    }
    this.router.navigate(['/main/attendance/add-attendance', this.outlet?.id], navigationExtras);
  }

  async goToBackPage(){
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
            this.router.navigate(['/main/retailing/outlet-dashboard', this.outlet?.id])
          }
        }
      ]
    }).then((res:any) => {
      res.present();
    });
  }
    
  
}
