/* eslint-disable @angular-eslint/use-lifecycle-interface */
import {
  AfterViewInit,
  OnInit,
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
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';
import { AttendanceService } from 'src/app/main/attendance/service/attendance.service';

@Component({
  selector: 'app-outlet-location',
  templateUrl: './outlet-location.component.html',
  styleUrls: ['./outlet-location.component.scss'],
})
export class OutletLocationComponent implements OnInit {
  fromModule: string | null = null;
  basePath: string = '';
  coordinates: any;
  outletLatitude: any;
  outletLongitude: any;
  currLocLatitude: any;
  currLocLongitude: any;
  markerId!: string;
  circleMapId!: string[];
  disableNextButt: boolean = true;

  mapReady = false;
  routerState: any;

  constructor(
    private router: Router,
    private activateRoute: ActivatedRoute,
    private refreshService: RefreshService,
    private loadingController: LoadingController,
    private alertController: AlertController,
    private androidPermissions: AndroidPermissions,
    private attendanceService: AttendanceService
  ) {

    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }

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

  ngOnInit() {
    this.routerState = this.router.getCurrentNavigation()?.extras.state;
    console.log('routerState-->> ', this.routerState);
  }

  async printCurrentPosition() {
    try {
      this.coordinates = await Geolocation.getCurrentPosition({
        maximumAge: 3000,
        enableHighAccuracy: true,
      });
      console.log('Current position:', this.coordinates?.coords);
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
      id: 'my-map-outlet', // Unique identifier for this map instance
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

  // /"@capacitor/filesystem": "^5.0.5",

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
  }

  async ngAfterViewInit() {
    await this.chckAppGpsPermission();
  }

  async requestToSwitchOnGPS() {
    const stat = await this.attendanceService.enableLocation();
    if (stat) {
      this.createMap().then(() => {
        console.log('map is created!!!'), (this.mapReady = true);
        this.disableNextButt = false;
      });
    }
  }

  async callCurrentLoc() {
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
    this.createMap();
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

  goToNextPage() {
    console.log('Before payload-->> ', this.routerState);
    this.routerState['latitude'] = this.currLocLatitude;
    this.routerState['longitude'] = this.currLocLongitude;
    // this.routerState = {
    //   'latitude' : this.currLocLatitude,
    //   'longitude' : this.currLocLongitude
    // }
    // this.routerState?.longitude = this.currLocLongitude;
    console.log('payload-->> ', this.routerState);

    const navigationExtras: NavigationExtras = {
      state: this.routerState,
    };
    // this.router.navigate(
    //   ['main/retailing/outlet/add-outlet/outlet-location/outlet-image'],
    //   navigationExtras
    // );

    this.router.navigate(
      [`${this.basePath}/outlet/add-outlet/outlet-location/outlet-image`],
      {
        state: this.routerState,
        queryParams: { from: this.fromModule }
      }
    );
  }

  ionViewWillEnter() {
    // if (!this.mapReady) {
    //   console.log('map is creating for the second');
    //   this.createMap().then(() => {
    //     console.log('map is created!!!'), (this.mapReady = true);
    //     this.disableNextButt = false;
    //   });
    //   // this.mapReady = true;
    // }
  }

  ionViewWillLeave() {
    this.destroyMap();
    this.mapReady = false;
  }
}
