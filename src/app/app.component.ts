import { Component, NgZone } from '@angular/core';
import { PluginListenerHandle } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { RefreshService } from './shared/service/refresh.service';
import {
  AlertController,
  NavController,
  Platform,
  ToastController,
} from '@ionic/angular';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { AuthenticationService } from './auth/services/authentication.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(
    private refreshService: RefreshService,
    private ngZone: NgZone,
    private toastController: ToastController,
    private platform: Platform,
    private router: Router,
    private location: Location,
    private alertController: AlertController,
    private authenticationService: AuthenticationService,
    private nav: NavController
  ) {
    // this.isLoggedIn()
    this.backButtonEvent();
    // this.initialApp();
  }

  // isLoggedIn() {
  //   this.authenticationService.authenticationState.subscribe((state:any) => {

  //   });
  // }

  backButtonEvent() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      console.log('Current URL:', this.router.url);
      if (this.router.url === '/main') {
        this.backButtonAlert();
      }
      // else if (this.router.url === '/main/retailing/beat-list') {
      //   console.log('Are you sure go back!');
      //   this.backButton();
      // }
      else {
        this.location.back();
        // navigator.app.backHistory();
      }
    });
  }

  async backButtonAlert() {
    const alert = await this.alertController.create({
      message: 'Do you want to close the app!',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            console.log('Cancel clicked');
          },
        },
        {
          text: 'Close App',
          handler: () => {
            this.closeApp();
          },
        },
      ],
    });
    await alert.present();
  }

  // async backButton() {
  //   const alert = await this.alertController.create({
  //     message: 'Are you sure want to back to previous page?',
  //     buttons: [
  //       {
  //         text: 'Cancel',
  //         role: 'cancel',
  //         handler: () => {
  //           console.log('Cancel clicked');
  //         },
  //       },
  //       {
  //         text: 'Ok',
  //         handler: () => {
  //           this.location.back();
  //         },
  //       },
  //     ],
  //   });
  //   await alert.present();
  // }

  closeApp() {
    (navigator as any).app.exitApp();
  }
  isLoggedIn(){
    return this.authenticationService.isLoggedIn()
  }
}
