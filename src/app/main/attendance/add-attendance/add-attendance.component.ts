import { DatePipe, IMAGE_LOADER } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  CameraPreview,
  CameraPreviewOptions,
  CameraSampleOptions,
  CameraPreviewPictureOptions,
} from '@capacitor-community/camera-preview';
import { Capacitor } from '@capacitor/core';
import { LoadingController, ToastController } from '@ionic/angular';
import { catchError, map, throwError } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';
import { ImageService } from 'src/app/shared/service/image.service';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';
import { RefreshService } from 'src/app/shared/service/refresh.service';

@Component({
  selector: 'app-add-attendance',
  templateUrl: './add-attendance.component.html',
  styleUrls: ['./add-attendance.component.scss'],
  providers: [DatePipe],
})
export class AddAttendanceComponent implements OnInit {
  constructor(
    private activatedRoute: ActivatedRoute,
    private toastController: ToastController,
    private refreshService: RefreshService,
    private imageService: ImageService,
    private outletDetailService: OutletDetailService,
    private loadingController: LoadingController,
    private httpService: HttpService,
    private datePipe: DatePipe,
    private router: Router,
   
  ) {
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');
    this.date = this.datePipe.transform(this.date, 'yyyy-MM-dd');
  }

  outlet: any;
  formData!: FormData;
  userDetails: any;
  image = '';
  cameraActive = false;
  capturedSnapURL!: string;
  outletList:any;
  outletId:any
  date: any = new Date();

  ngOnInit() {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.outletId = this.outlet.id
    console.log(this.outlet);
    this.outletDetailService.getDataList().subscribe(data=>{
      this.outletList=data;
      console.log("OUtlet list--->",this.outletList);
    })
    
  }

  selectedImage: any = {
    dataUrl: '',
    format: '',
    saved: false,
    webPath: '',
  };

  checkPlatformForWeb() {
    if (Capacitor.getPlatform() == 'web' || Capacitor.getPlatform() == 'ios')
      return true;
    return false;
  }

  async getPicture() {}

  onUpload(event: any) {
    const imageBlob = this.base64toBlob(event);
    const imageFile = new File([imageBlob], `attandanceimg.png`, {
      type: 'png',
    });
    this.formData = new FormData();
    this.formData.append('selfie', imageFile);
    // this.formData.append('selfie', new File([this.base64toBlob(event)], `attandanceimg.png` , { type: 'png' }));
    this.formData.append('activityType', 'store_login');
    this.formData.append('outlet', this.outlet.id);
    this.formData.append('createdBy', this.userDetails?.userId);

    try {
      if (
        this.outlet.latitude!= '' && this.outlet.longitude != ''
      ) {
        this.formData.append('lat',  this.outlet.latitude|| '');
        this.formData.append('lon', this.outlet.longitude || '');
      }
      // console.log('this.formData-->> ', this.formData);
      this.formData.forEach((res: any) => {
        console.log('res formData->', res);
      });
    } catch (error) {
      console.log(error);
    }
  }

  saveStoreCheckIn() {

    const attendance = {
      date: this.date,
      attendance: true
    };
    localStorage.setItem('attendance', JSON.stringify(attendance));
    
    this.router.navigate(['/main/retailing/outlet-dashboard',this.outlet.id])
    // console.log('saveStoreCheckIn----->>>>>>', this.formData);
    // if (this.formData != undefined) {
    //   this.loadingController
    //     .create({
    //       message: 'Loading...',
    //     })
    //     .then((loading: any) => {
    //       loading.present();
    //       // return
    //       // this.onUpload(this.selectedImage.webPath);
    //       // console.log(this.formData);
    //       // return
    //       const response$ = this.httpService
    //         .fileUploadRequest('/api/user/storeCheckin', this.formData)
    //         .pipe(
    //           map((res: any) => {
    //             console.log(res);
    //             loading.dismiss();
    //             if (res.status === 200) {
    //               this.presentToast('Your attendance saved successfull.');
    //               // loading.dismiss();
    //               localStorage.setItem('store_checkin', JSON.stringify(true));
    //               localStorage.setItem(
    //                 'day_store_checkin',
    //                 JSON.stringify(true)
    //               );
    //               localStorage.setItem(
    //                 'store_checkin_date',
    //                 JSON.stringify(
    //                   this.datePipe.transform(new Date(), 'dd-MM-yyyy')
    //                 )
    //               );
    //               localStorage.setItem(
    //                 'profile_pic_name',
    //                 JSON.stringify(res.data?.selfieImagePath)
    //               );
    //               localStorage.setItem('outletLat', '');
    //               localStorage.setItem('outletLong', '');
    //               this.refresh();
    //               // setTimeout(() => {
    //               //   this.router.navigate(['/users/dashboard'])
    //               // }, 100);
    //               // .then(()=>{
    //               //   window.location.reload();
    //               // })
    //             }
    //           }),
    //           map((res: any) => {
    //             this.router.navigate(['/users/dashboard']);
    //           }),
    //           catchError((err) => {
    //             // console.log('err cauth: ', err);
    //             // loading.dismiss();
    //             console.log(err);
    //             loading.dismiss();
    //             if (
    //               err.error.status === 406 &&
    //               err.error.message !== 'You are already Logged in '
    //             ) {
    //               this.presentToast(err.error?.message);
    //             } else if (
    //               err.error.status === 406 &&
    //               err.error.message === 'You are already Logged in '
    //             ) {
    //               // this.presentToast(err.error?.message)
    //               localStorage.setItem('store_checkin', JSON.stringify(true));
    //               localStorage.setItem(
    //                 'day_store_checkin',
    //                 JSON.stringify(true)
    //               );
    //               localStorage.setItem(
    //                 'store_checkin_date',
    //                 JSON.stringify(
    //                   this.datePipe.transform(new Date(), 'dd-MM-yyyy')
    //                 )
    //               );
    //               this.refresh();
    //               setTimeout(() => {
    //                 this.router.navigate(['/main/retailing/outlet-dashboard/',this.outletList.id,this.outletList.outletName
    //                 ,this.outletList.latitude,this.outletList.longitude]);
    //               }, 200);
    //             }
    //             return throwError(() => err);
    //           })
    //         );
    //       response$.subscribe();
    //       //   .subscribe({
    //       //     next:(res:any)=>{
    //       //       console.log(res);
    //       //       loading.dismiss();
    //       //       if(res.status === 200){
    //       //         this.presentToast('Your attendance saved successfull.');
    //       //         // loading.dismiss();
    //       //         localStorage.setItem('store_checkin', JSON.stringify(true));
    //       //         localStorage.setItem('day_store_checkin', JSON.stringify(true));
    //       //         localStorage.setItem('store_checkin_date', JSON.stringify(this.datePipe.transform(new Date(), 'dd-MM-yyyy')));
    //       //         localStorage.setItem('profile_pic_name', JSON.stringify(res.data?.selfieImagePath));
    //       //         localStorage.setItem('outletLat', '');
    //       //         localStorage.setItem('outletLong', '');
    //       //         this.refresh();
    //       //         this.router.navigate(['/users/dashboard']);
    //       //         // setTimeout(() => {
    //       //         //   this.router.navigate(['/users/dashboard'])
    //       //         // }, 100);
    //       //         // .then(()=>{
    //       //         //   window.location.reload();
    //       //         // })
    //       //       }
    //       //     },
    //       //     error: (err:any)=> {
    //       //       console.log(err);
    //       //       loading.dismiss();
    //       //       if(err.error.status === 406){
    //       //         this.presentToast(err.error?.message)
    //       //       }
    //       //     }
    //       // })
    //     });
    // }
  }

  dataURItoBlob(dataURI: any, type: any) {
    const byteString = window.atob(dataURI.split(',')[1]);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([int8Array], { type: 'image/png' });
    return blob;
  }

  base64toBlob(base64: any) {
    // const byteCharacters = atob(base64);
    const byteCharacters = atob(
      base64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '')
    );
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'image/png' });
    // const blob = new Blob([int8Array], { type: 'image/png' });
    return blob;
  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'bottom',
    });

    await toast.present();
  }

  refresh() {
    this.refreshService.setRefresh(true);
  }

  async takePicture3() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      position: 'front',
      height: 1920,
      width: 1080,
    };
    CameraPreview.start(cameraPreviewOptions).then((res: any) => {
      this.takePicture2();
    });
  }

  async takePicture2() {
    const cameraSampleOptions: CameraSampleOptions = {
      quality: 50,
    };

    const result = await CameraPreview.captureSample(cameraSampleOptions);
    // const base64PictureData = result.value;

    this.selectedImage.webPath = result.value;
    // this.selectedImage.webPath = "data:image/jpeg;base64, " +res.base64String;
    console.log('In Base64String....>>>>>>>>>>');
    this.onUpload(result);
  }

  openCamera() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      // position: 'front',
      // parent: "cameraPreview",
      // className: "cameraPreview",
      // rotateWhenOrientationChanged: true,
      // width: 20,
      // height: 20
      // x: 100,
      // y: 100,
      position: 'front', // front or rear
      parent: 'content', // the id on the ion-content
      className: 'cameraPreview',
      width: window.screen.width, //width of the camera display
      height: window.screen.height - 300, //height of the camera
      // toBack: false,
      // correctOrientation: true,
    };
    CameraPreview.start(cameraPreviewOptions);
    this.cameraActive = true;
  }

  async stopCamera() {
    await CameraPreview.stop();
    this.cameraActive = false;
  }

  async captureImage() {
    const CameraPreviewPictureOptions: CameraPreviewPictureOptions = {
      quality: 50,
      // width: 100,
      // height: 100
    };

    const result = await CameraPreview.capture(CameraPreviewPictureOptions);

    // this.image = `data:image/jpeg;base64, ${result.value}`;
    // this.selectedImage.webPath = "data:image/jpeg;base64, " + result.value;
    // console.log('In Base64String....>>>>>>>>>>');
    // this.onUpload("data:image/jpeg;base64, " + result.value);
    await this.imageService
      .rotateBase64Image('data:image/jpeg;base64, ' + result.value, -90)
      .then((rotatedBase64) => {
        this.selectedImage.webPath = rotatedBase64;
        // this.onUpload(rotatedBase64);
        this.onUpload(rotatedBase64);
      });

    // setTimeout(() => {
    //   this.onUpload(this.selectedImage.webPath);
    // }, 1000);

    this.stopCamera();
  }

  flipCamera() {
    CameraPreview.flip();
  }

  ionViewDidLeave() {
    this.stopCamera();
  }
}
