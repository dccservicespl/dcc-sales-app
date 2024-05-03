import { Injectable } from '@angular/core';
import { AlertController, Platform } from '@ionic/angular';
import {Location} from '@angular/common'
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class HardBackbuttonService {
  constructor(private platform: Platform,private alertController: AlertController,
    private location : Location,private router : Router,
  ) {}

  backbuttonListener() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      if(this.router.url === '/home'){
        this.showAlert();
      }else{
        this.location.back();
      }
    });
  }

  async showAlert() {
    const alert = await this.alertController.create({
      header: 'Confirm',
      message: 'Are you sure want to go back?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            console.log('Back button alert dismissed');
          },
        },
        {
          text:'Yes',
          handler:()=>{
            console.log('Back button action');
            
          }
        }
      ],
    });
  }
}
