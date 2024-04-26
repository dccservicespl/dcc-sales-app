import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CameraPreview, CameraPreviewOptions, CameraSampleOptions, CameraPreviewPictureOptions } from '@capacitor-community/camera-preview';
import { ImageService } from 'src/app/shared/service/image.service';


@Component({
  selector: 'app-outlet-image',
  templateUrl: './outlet-image.component.html',
  styleUrls: ['./outlet-image.component.scss'],
})
export class OutletImageComponent  implements OnInit {
  selectedImage: any = {
    dataUrl: "",
    format: "",
    saved: false,
    webPath: ""
  };

  constructor(private imageService: ImageService, 
    private router: Router) { }

  ngOnInit() {
    console.log();
    
  }


  image = '';
  cameraActive = false;

   openCamera() {
  const cameraPreviewOptions: CameraPreviewOptions = {
    
      position: 'front', // front or rear
      parent: 'content', // the id on the ion-content
      className: 'cameraPreview',
      width: window.screen.width, //width of the camera display
      height: window.screen.height, 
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

  }

  const result = await CameraPreview.capture(CameraPreviewPictureOptions)

  await this.imageService.rotateBase64Image("data:image/jpeg;base64, " + result.value, -90).then((rotatedBase64) => {
    this.selectedImage.webPath = rotatedBase64;
  });

  this.stopCamera();
}

  goToPreviewPage(){
    this.router.navigate([''])
  }

}
