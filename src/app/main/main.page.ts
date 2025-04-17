/* eslint-disable @angular-eslint/use-lifecycle-interface */
import { Component, NgZone } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { PluginListenerHandle } from '@capacitor/core';
import { Network } from '@capacitor/network';
import { AlertController, ToastController } from '@ionic/angular';
import { RefreshService } from '../shared/service/refresh.service';
import { DatePipe } from '@angular/common';
import { AppComponent } from '../app.component';
import { UpdateService } from '../auth/services/update.service';
import { LayoutService } from '../layout/main-layout/service/layout.service';

@Component({
    selector: 'app-users',
    templateUrl: './main.page.html',
    styleUrls: ['./main.page.scss'],
    providers: [DatePipe]
})
export class MainPage {

  networkListner!: Promise<PluginListenerHandle>;
  status:boolean | undefined;
  model: any = {};

  appPages: any = [];
  // public appPagesArr = [
  //   {
  //     title: 'Tour plan',
  //     url: '/main/tourplan/my-tourplan',
  //     icon: 'bookmark',
  //     image: 'bookmarks-outline.svg',
  //   },
  //   {
  //     title: 'Change Beat',
  //     url: '/main/beat-change',
  //     icon: 'bookmark',
  //     image: 'bookmarks-outline.svg',
  //   },
  //   {
  //     title: "Today's Sale Summary",
  //     url: '/main/users/todaysActivity',
  //     icon: 'bookmark',
  //     image: 'bookmarks-outline.svg',
  //   },
  //   {
  //     title: 'Timeline',
  //     url: '/main/users/timeline',
  //     icon: 'bookmark',
  //     image: 'bookmarks-outline.svg',
  //   },
  // ];
  userDetails: any;
  currentDate: any;
  outlet: any;
  profileRank: any;
  errMsg: any = '';
  appVersion: string = '';
  imageToShow: any = '';
  soId!: number;
  userName:any
  startDateTime:any
  showButton:boolean=true
  attendance:any

    constructor(private router: Router,
        private refreshService: RefreshService,
        private ngZone: NgZone,
        private toastController: ToastController,
          // private profileService: ProfileService,
          private datePipe: DatePipe,
          private updateService: UpdateService,
          private layoutService: LayoutService,
          private backbuttonAlert:AppComponent,
          private alertController: AlertController,){
        console.log("Main Page...");
        // this.networkListner
        this.initialApp();

        this.userDetails = JSON.parse(localStorage.getItem('userDetails') || 'null');
    if(this.userDetails != null)
        this.soId = this.userDetails?.userId;
      this.userName = this.userDetails?.userName;

    this.attendance= JSON.parse(localStorage.getItem('attendance') ||'null');
    console.log(this.attendance);

    if(this.attendance!=null){
      {
        if(this.attendance.attendance == true)
          this.startDateTime = this.attendance.date
      this.showButton=true;
      }

    }else{
      this.showButton=false;
    }

    }



    async initialApp(){
        this.networkListner = Network.addListener('networkStatusChange', status => {
          this.ngZone.run(() => {
            this.changeStatus(status);
          });
          // console.log('Network status changed', status);
        });

        const status = await Network.getStatus();
        this.changeStatus(status);
        console.log('Network status:', status, this.networkListner);
      }

      changeStatus(status:any) {
        console.log(status);

        this.status = status?.connected;
        console.log(this.status);

        if(!this.status) {
          console.log('in modal');
          // this.presentToast('top', this.status)

          this.model = {
            background: '/assets/images/error.png',
            title: 'No Connection',
            subtitle: 'Your internet connection was',
            description: "interrupted, Please retry.",
            titleColor: 'dark',
            color: 'medium',
            button: 'RETRY',
            buttonColor: 'dark'
          };
          this.ngOnDestroy();
        }
      }

      checkStatus(event:any) {
        this.initialApp();
      }




  updateEndDatetime(){

    // this.startDateTime=this.activeTab.date;
    // console.log("startDateTime",this.startDateTime);

    const payload:any={
      soId:{
        id:this.soId
      },
      startTimeDate:this.startDateTime
      // startTimeDate:"2024-05-17"
    }
    console.log("Palyload",payload);

    this.layoutService.updateEndDatetime(payload)?.subscribe({
      next:(res:any)=>{
        if(res.status === 200){
          console.log("Updated Successfully");
          this.showButton=false
          // localStorage.setItem('attendance', JSON.stringify(null));
          this.attendance = { date: '', attendance: false };
          this.refreshService.setRefresh(true);

        }else if(res.status === 302){
          console.log("Date End Time Already update");
        }
        else{
          console.error("Faild to update", res.status)
        }
      },
      error: (err:any) => {
        console.log(err);
      }
    })
  }



  dayEnd(){
    this.updateEndDatetime();
    this.backButtonAlert()
  }

  async backButtonAlert() {
    const alert = await this.alertController.create({
      message: 'Thank you for Day End!',
      buttons: [
        {
          text: 'Close App',
          handler: () => {
            this.closeApp();
          },
        },
      ],
      backdropDismiss: false
    });
    await alert.present();
  }

  closeApp() {
    (navigator as any).app.exitApp();
  }

      async ngOnDestroy() {
        // this.backButtonSubscription.unsubscribe();
        if(this.networkListner)
          (await this.networkListner).remove();
      }

    goToDashboard(){
        this.router.navigate(['/main']);
      }
 }
