import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todays-activity',
  templateUrl: './todays-activity.component.html',
  styleUrls: ['./todays-activity.component.scss'],
})
export class TodaysActivityComponent {
  userDtl: any;
  todaysActivityDtl: any;
  primaryCatArr: any;
  secondaryCatArr: any;
  skuCatArr: any;
  showPrimary: boolean = true;
  showSecondary: boolean = false;
  showSku: boolean = false;
  showSummary: boolean = false;
  showSales: boolean = true;

  constructor(private userService: UserService, private alertController: AlertController, private router: Router,) {
    this.userDtl = JSON.parse(localStorage.getItem('userDetails') || '');
    this.fetchTodaysActivity();
  }

  fetchTodaysActivity() {
    this.userService
      .fetchTodaysActivity(this.userDtl?.userId)
      ?.subscribe((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.todaysActivityDtl = res?.data;
          this.primaryCatArr = res?.data?.primaryCat;
          this.secondaryCatArr = res?.data?.secondaryCat;
          this.skuCatArr = res?.data?.sku;
        }
      });
  }

  segmentChanged(event: any) {
    console.log(event?.detail.value);

    if (event?.detail.value === 'Primary') {
      this.showPrimary = true;
      this.showSecondary = false;
      this.showSku = false;
    } else if (event?.detail.value === 'Secondary') {
      this.showPrimary = false;
      this.showSecondary = true;
      this.showSku = false;
    } else if (event?.detail.value === 'Sku') {
      this.showPrimary = false;
      this.showSecondary = false;
      this.showSku = true;
    } else if (event?.detail.value === 'Sales') {
      this.showSales = true;
      this.showSummary = false;
      this.showPrimary = false;
    } else {
      this.showSummary = true;
      this.showSales = false;
      this.showPrimary = true;
    }
  }

  async goToBackPage() {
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
            // this.saveActivity();
            this.router.navigate(['/main'])
          }
        }
      ]
    }).then((res: any) => {
      res.present();
    });
  }
}
