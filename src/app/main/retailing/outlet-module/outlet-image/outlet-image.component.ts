import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import {
  CameraPreview,
  CameraPreviewOptions,
  CameraSampleOptions,
  CameraPreviewPictureOptions,
} from '@capacitor-community/camera-preview';
import { ImageService } from 'src/app/shared/service/image.service';

@Component({
  selector: 'app-outlet-image',
  templateUrl: './outlet-image.component.html',
  styleUrls: ['./outlet-image.component.scss'],
})
export class OutletImageComponent implements OnInit {
  fromModule: string | null = null;
  basePath: string = '';
  selectedImage: any = {
    dataUrl: '',
    format: '',
    saved: false,
    webPath: '',
  };
  routerState: any;

  constructor(private imageService: ImageService, private router: Router, private activateRoute: ActivatedRoute,) {
    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }
  }

  ngOnInit() {
    this.routerState = this.router.getCurrentNavigation()?.extras.state;
    console.log('routerState-->> ', this.routerState);
  }

  image = '';
  cameraActive = false;

  openCamera() {
    const cameraPreviewOptions: CameraPreviewOptions = {
      position: 'rear', // front or rear
      parent: 'content', // the id on the ion-content
      className: 'cameraPreview',
      width: window.screen.width, //width of the camera display
      height: window.screen.height - 300,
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

    // await this.imageService.rotateBase64Image("data:image/jpeg;base64, " + result.value, -90).then((rotatedBase64) => {
    //   this.selectedImage.webPath = rotatedBase64;
    // });

    this.selectedImage.webPath = 'data:image/jpeg;base64, ' + result.value;
    this.onUpload('data:image/jpeg;base64, ' + result.value);

    this.stopCamera();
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

  async onUpload(event: any) {
    const imageBlob = this.base64toBlob(event);

    const imageFile = new File([imageBlob], `outletimg.png`, { type: 'png' });
    console.log(imageFile);

    this.routerState['outletImg'] = imageFile;
  }

  removeOutletImg() {
    this.selectedImage.webPath = '';
  }

  goToPreviewPage() {
    // const navigationExtras: NavigationExtras = {
    //   state: this.routerState,
    // };
    // this.router.navigate(
    //   ['main/retailing/outlet/add-outlet/outlet-location/outlet-image/review'],
    //   navigationExtras
    // );
    this.router.navigate(
      [`${this.basePath}/outlet/add-outlet/outlet-location/outlet-image/review`],
      {
        state: this.routerState,
        queryParams: { from: this.fromModule }
      }
    );
  }
}
