import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  CameraPreview,
  CameraPreviewOptions,
  CameraSampleOptions,
  CameraPreviewPictureOptions
} from '@capacitor-community/camera-preview';
import { Capacitor } from '@capacitor/core';
import { LoadingController, ToastController } from '@ionic/angular';
import { catchError, map, throwError } from 'rxjs';
import { HttpService } from 'src/app/shared/service/http.service';
import { ImageService } from 'src/app/shared/service/image.service';
import { RefreshService } from 'src/app/shared/service/refresh.service';

@Component({
  selector: 'app-add-attendance',
  templateUrl: './add-attendance.component.html',
  styleUrls: ['./add-attendance.component.scss'],
})
export class AddAttendanceComponent implements OnInit {
  outlet: any;
  formData!: FormData;

  constructor(
    private loadingController: LoadingController,
    private httpService: HttpService,
    private datePipe: DatePipe,
    private router: Router,
    private toastController: ToastController,
    private refreshService: RefreshService,
    private imageService: ImageService
  ) {}

  userDetails: any;
  ngOnInit() {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.outlet = this.userDetails?.assotiateOutletList[0].outlet;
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

  //  options: CameraOptions = {
  //   quality: 100,
  //   destinationType: this.camera.DestinationType.DATA_URL,
  //   encodingType: this.camera.EncodingType.JPEG,
  //   mediaType: this.camera.MediaType.PICTURE,
  //   cameraDirection: this.camera.Direction.FRONT
  // }

  async getPicture() {
    //cap camera
    // const image =
    // await Camera.getPhoto({
    // quality: 50,
    // source: CameraSource.Camera,
    // // source: CameraSource.Prompt,
    // direction: CameraDirection.Front,
    // width: 600,
    // allowEditing: false,
    // // resultType:  this.checkPlatformForWeb() ? CameraResultType.DataUrl : CameraResultType.Base64
    // resultType: CameraResultType.Base64
    // }).then((res:any)=> {
    // console.log('In camera clicked res...', JSON.stringify(res));
    // this.selectedImage = res;
    // if(this.checkPlatformForWeb()){
    //   this.selectedImage.webPath = res.dataUrl;
    //   this.onUpload(res);
    //   console.log('In DataUri....>>>>>>>>>>');
    // }else{
    //   this.selectedImage.webPath = "data:image/jpeg;base64, " +res.base64String;
    //   console.log('In Base64String....>>>>>>>>>>');
    //   this.onUpload(res);
    // }
    // this.selectedImage.webPath = "data:image/jpeg;base64, " +res.base64String;
    // console.log('In Base64String....>>>>>>>>>>');
    // this.onUpload(res);
    // });
    //cap camera
    // console.log('image: ', image);
    // this.selectedImage = image;
    // if(this.checkPlatformForWeb()){
    //   this.selectedImage.webPath = image.dataUrl;
    // }else{
    //   this.selectedImage.webPath = "data:image/jpeg;base64, " +image.base64String
    // }
    // const image = await this.camera.getPicture(this.options);
    // this.selectedImage = 'data:image/jpeg;base64,' + image;
    // .then((imageData) => {
    //   let base64Image = 'data:image/jpeg;base64,' + imageData;
    //   this.selectedImage = base64Image;
    //   console.log('this.selectedImage--> ', this.selectedImage);
    // }, (err) => {
    //   console.log(err);
    // });
    // const options: CameraOptions = {
    //   quality: 50,
    //   destinationType: this.camera.DestinationType.FILE_URI,
    //   encodingType: this.camera.EncodingType.JPEG,
    //   mediaType: this.camera.MediaType.PICTURE,
    //   correctOrientation: true,
    //   sourceType: 1,
    // };
    // const image = await this.camera.getPicture(options);
    // setTimeout(() => {
    //   this.onUpload(this.selectedImage);
    // }, 500);
  }

  //New camera get pic method
  //  takePicture = async () => {
  //   const image = await Camera.getPhoto({
  //     quality: 90,
  //     allowEditing: true,
  //     direction: CameraDirection.Front,
  //     resultType: CameraResultType.Uri
  //   });

  //   // image.webPath will contain a path that can be set as an image src.
  //   // You can access the original file using image.path, which can be
  //   // passed to the Filesystem API to read the raw data of the image,
  //   // if desired (or pass resultType: CameraResultType.Base64 to getPhoto)
  //   var imageUrl = image.webPath;

  //   // Can be set to the src of an image now
  //   // imageElement.src = imageUrl;
  // };

  onUpload(event: any) {
    //   const myFile = new File([this.selectedImage], `attendanceimg.${event.format}`, {
    //     type: this.selectedImage.format,
    // });

    // const imageBlob = this.dataURItoBlob(this.checkPlatformForWeb() ? this.selectedImage.dataUrl.toString() : this.selectedImage.base64String,
    // `attandanceimg.${event.format}`);
    //
    // const imageBlob = this.checkPlatformForWeb() ? this.dataURItoBlob(this.selectedImage.dataUrl.toString(), `attandanceimg.${event.format}`) : this.base64toBlob(event.base64String);

    // const imageBlob =  this.base64toBlob("data:image/jpeg;base64, " +event.base64String);
    const imageBlob = this.base64toBlob(event);

    // const imageFile = new File([imageBlob], `attandanceimg.${event.format}` , { type: event.format });
    // const imageFile = new File([imageBlob], `attandanceimg.png` , { type: 'png' });

    // console.log(myFile);

    // setTimeout(() => {
    const imageFile = new File([imageBlob], `attandanceimg.png`, {
      type: 'png',
    });
    this.formData = new FormData();
    this.formData.append('selfie', imageFile);
    // this.formData.append('selfie', new File([this.base64toBlob(event)], `attandanceimg.png` , { type: 'png' }));
    this.formData.append('activityType', 'store_login');
    this.formData.append('outlet', this.outlet.id);
    this.formData.append('createdBy', this.userDetails?.userId);
    // console.log(!localStorage.getItem('outletLat'));
    try {
      if (
        localStorage.getItem('outletLat') != '' &&
        localStorage.getItem('outletLong') != ''
      ) {
        this.formData.append(
          'lat',
          JSON.parse(localStorage.getItem('outletLat') || '')
        );
        this.formData.append(
          'lon',
          JSON.parse(localStorage.getItem('outletLong') || '')
        );
      }
      // console.log('this.formData-->> ', this.formData);
      this.formData.forEach((res: any) => {
        console.log('res formData->', res);
      });
    } catch (error) {
      console.log(error);
    }

    // console.log(this.formData);
    // }, 1500);
  }
  saveStoreCheckIn() {
    console.log('saveStoreCheckIn----->>>>>>', this.formData);

    if (this.formData != undefined) {
      this.loadingController
        .create({
          message: 'Loading...',
        })
        .then((loading: any) => {
          loading.present();
          // return
          // this.onUpload(this.selectedImage.webPath);
          // console.log(this.formData);
          // return
          const response$ = this.httpService
            .fileUploadRequest('/api/user/storeCheckin', this.formData)
            .pipe(
              map((res: any) => {
                console.log(res);
                loading.dismiss();
                if (res.status === 200) {
                  this.presentToast('Your attendance saved successfull.');
                  // loading.dismiss();
                  localStorage.setItem('store_checkin', JSON.stringify(true));
                  localStorage.setItem(
                    'day_store_checkin',
                    JSON.stringify(true)
                  );
                  localStorage.setItem(
                    'store_checkin_date',
                    JSON.stringify(
                      this.datePipe.transform(new Date(), 'dd-MM-yyyy')
                    )
                  );
                  localStorage.setItem(
                    'profile_pic_name',
                    JSON.stringify(res.data?.selfieImagePath)
                  );
                  localStorage.setItem('outletLat', '');
                  localStorage.setItem('outletLong', '');
                  this.refresh();

                  // setTimeout(() => {
                  //   this.router.navigate(['/users/dashboard'])
                  // }, 100);
                  // .then(()=>{
                  //   window.location.reload();
                  // })
                }
              }),
              map((res: any) => {
                this.router.navigate(['/users/dashboard']);
              }),
              catchError((err) => {
                // console.log('err cauth: ', err);
                // loading.dismiss();
                console.log(err);
                loading.dismiss();
                if (
                  err.error.status === 406 &&
                  err.error.message !== 'You are already Logged in '
                ) {
                  this.presentToast(err.error?.message);
                } else if (
                  err.error.status === 406 &&
                  err.error.message === 'You are already Logged in '
                ) {
                  // this.presentToast(err.error?.message)
                  localStorage.setItem('store_checkin', JSON.stringify(true));
                  localStorage.setItem(
                    'day_store_checkin',
                    JSON.stringify(true)
                  );
                  localStorage.setItem(
                    'store_checkin_date',
                    JSON.stringify(
                      this.datePipe.transform(new Date(), 'dd-MM-yyyy')
                    )
                  );
                  this.refresh();

                  setTimeout(() => {
                    this.router.navigate(['/users/dashboard']);
                  }, 200);
                }
                return throwError(() => err);
              })
            );
          response$.subscribe();

          //   .subscribe({
          //     next:(res:any)=>{
          //       console.log(res);
          //       loading.dismiss();
          //       if(res.status === 200){
          //         this.presentToast('Your attendance saved successfull.');
          //         // loading.dismiss();
          //         localStorage.setItem('store_checkin', JSON.stringify(true));
          //         localStorage.setItem('day_store_checkin', JSON.stringify(true));
          //         localStorage.setItem('store_checkin_date', JSON.stringify(this.datePipe.transform(new Date(), 'dd-MM-yyyy')));
          //         localStorage.setItem('profile_pic_name', JSON.stringify(res.data?.selfieImagePath));
          //         localStorage.setItem('outletLat', '');
          //         localStorage.setItem('outletLong', '');
          //         this.refresh();
          //         this.router.navigate(['/users/dashboard']);
          //         // setTimeout(() => {
          //         //   this.router.navigate(['/users/dashboard'])
          //         // }, 100);
          //         // .then(()=>{
          //         //   window.location.reload();
          //         // })
          //       }
          //     },

          //     error: (err:any)=> {
          //       console.log(err);
          //       loading.dismiss();
          //       if(err.error.status === 406){
          //         this.presentToast(err.error?.message)
          //       }
          //     }
          // })
        });
    }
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

  // base64toBlob1(base64String: string): Blob {
  //   // Convert the Base64 string to a Uint8Array
  //   const binaryString = atob(base64String);
  //   const len = binaryString.length;
  //   const bytes = new Uint8Array(len);
  //   for (let i = 0; i < len; i++) {
  //     bytes[i] = binaryString.charCodeAt(i);
  //   }

  //   // Create a Blob from the Uint8Array
  //   return new Blob([bytes], {type: 'image/png'});
  // }
  //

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

  //New cam-prev plugin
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

  image = '';
  cameraActive = false;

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

  // Native Camera plugin

  capturedSnapURL!: string;

  // cameraOptions: CameraOptions = {
  //   quality: 20,
  //   cameraDirection: 1,
  //   destinationType: this.camera.DestinationType.DATA_URL,
  //   encodingType: this.camera.EncodingType.JPEG,
  //   mediaType: this.camera.MediaType.PICTURE,
  //   correctOrientation: true,
  //   allowEdit: false
  // };

  // takeSnap() {
  //   this.camera.getPicture(this.cameraOptions).then((imageData:any) => {
  //     this.selectedImage.webPath = "data:image/jpeg;base64, " + imageData;
  //     console.log('In Base64String....>>>>>>>>>>');
  //     this.onUpload("data:image/jpeg;base64, " + imageData);
  //   }, (err) => {

  //     console.log(err);
  //     // Handle error
  //   });
  // }

  ionViewDidLeave() {
    this.stopCamera();
  }
}
