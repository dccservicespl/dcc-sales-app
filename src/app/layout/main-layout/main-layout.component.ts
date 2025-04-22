import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UpdateService } from 'src/app/auth/services/update.service';
import { RefreshService } from 'src/app/shared/service/refresh.service';
import { LayoutService } from './service/layout.service';
import { AppComponent } from 'src/app/app.component';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  providers: [DatePipe],
})
export class MainLayoutComponent {
  appPages: any = [];
  public appPagesArr = [
    {
      title: 'Tour plan',
      url: '/main/tourplan/my-tourplan',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    },
    {
      title: 'Change Beat',
      url: '/main/beat-change/',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    },
    {
      title: "Today's Sale Summary",
      url: '/main/users/todaysActivity',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    },
    {
      title: 'Timeline',
      url: '/main/users/timeline',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    },
    {
      title: 'Share Order',
      url: '/main/users/shareOrder',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    }
  ];
  userDetails: any;
  currentDate: any;
  outlet: any;
  profileRank: any;
  errMsg: any = '';
  appVersion: string = '';
  imageToShow: any = '';
  soId!: number;
  startDateTime:any
  showButton:boolean=true
attendance:any

  constructor(
    private refreshService: RefreshService,
    // private profileService: ProfileService,
    private datePipe: DatePipe,
    private updateService: UpdateService,
    private layoutService: LayoutService,
    private backbuttonAlert:AppComponent,
    private alertController: AlertController,
    private router: Router
  ) {

    //   this.updateService.appCurrentVersion.subscribe(res => {
    //     console.log('App version-->> ', res);
    //     this.appVersion = res;
    //   })
    //   // this.userDetails = JSON.parse(localStorage?.getItem('userDetails') || '');
    //   // this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM');
    //   // this.outlet = this.userDetails?.assotiateOutletList[0].outlet;
    //   this.refreshService.getRefresh().subscribe((value: boolean) => {
    //     let storeCheckIn = localStorage.getItem('store_checkin') || '';
    //     let storeCheckInSameDay = (localStorage.getItem('day_store_checkin') || '');
    //     let storeCheckInDate = (localStorage.getItem('store_checkin_date') || '') ;
    //     let currDate:any = this.datePipe.transform(new Date(), 'dd-MM-yyyy');
    //     if (value) {
    //       console.log('In Main Layout Menu');
    //       if (storeCheckIn === 'true') {
    //         // this.fetchProfileImg();
    //         this.appPages = this.appPagesArr;
    //       } else {
    //       this.appPages = [];
    //       this.imageToShow = '';
    //     }
    //   } else {
    //     if((storeCheckInSameDay === 'true' && storeCheckIn === 'false' && JSON.parse(storeCheckInDate.toString()) === currDate?.toString() ))
    //     {
    //       console.log('storeCheckInSameDay--->>>');
    //       this.appPages = this.appPagesArr;
    //       // this.callProfileRankData();
    //     }else{
    //       this.appPages = [];
    //       this.imageToShow = '';
    //     }
    //   }
    //   });
    //   this.refreshService.getLocalDataCheck().subscribe((value: boolean) => {
    //     console.log('In Main Layout Menu Local check value....', value);
    //     if (value) {
    //       // console.log('In Main Layout Menu Local check....');
    //       try {
    //         let storeCheckIn = localStorage.getItem('store_checkin') || '' || '';
    //         this.userDetails = JSON.parse(
    //           localStorage.getItem('userDetails') || ''
    //         );
    //         this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM');
    //         this.outlet = this.userDetails?.assotiateOutletList[0].outlet;
    //         if (storeCheckIn === 'true') {
    //           this.appPages = this.appPagesArr;
    //           // this.fetchProfileImg();
    //         }else {
    //         }
    //         // if((storeCheckInSameDay === 'true' && storeCheckIn === 'false' && JSON.parse(storeCheckInDate.toString()) === currDate?.toString() )){
    //         //   console.log('storeCheckInSameDay--->>>');
    //         //   this.appPages = this.appPagesArr;
    //         // }
    //         // this.callProfileRankData();
    //       } catch (error) {
    //         console.log(error);
    //       }
    //     } else {
    //       console.log('In Main Layout Menu Local check....');
    //       try {
    //         let storeCheckIn = localStorage.getItem('store_checkin') || '' || '';
    //         // this.userDetails = JSON.parse(
    //         //   localStorage.getItem('userDetails') || ''
    //         // );
    //         let storeCheckInSameDay = (localStorage.getItem('day_store_checkin') || '');
    //         let storeCheckInDate = (localStorage.getItem('store_checkin_date') || '') ;
    //         let currDate:any = this.datePipe.transform(new Date(), 'dd-MM-yyyy');
    //         this.userDetails = localStorage.getItem('userDetails');
    //         // console.log(this.userDetails);
    //         if(this.userDetails !== '' || this.userDetails !== undefined || this.userDetails !== null){
    //           this.userDetails = JSON.parse(this.userDetails)
    //           this.outlet = this.userDetails?.assotiateOutletList[0].outlet;
    //         }
    //         this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM');
    //         if (storeCheckIn === 'true') {
    //           this.appPages = this.appPagesArr;
    //           // this.fetchProfileImg();
    //         }else if((storeCheckInSameDay === 'true' && storeCheckIn === 'false' && JSON.parse(storeCheckInDate.toString()) === currDate?.toString() )){
    //           console.log('storeCheckInSameDay--->>>');
    //           this.appPages = this.appPagesArr;
    //         }
    //         // this.callProfileRankData();
    //       } catch (error) {
    //         console.log(error);
    //         // localStorage?.setItem('userDetails', '')
    //       }
    //     }
    //   });
    // }

    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || 'null');
    if(this.userDetails != null)
        this.soId = this.userDetails?.userId;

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


  // updateEndDatetime(){

  //   // this.startDateTime=this.activeTab.date;
  //   // console.log("startDateTime",this.startDateTime);

  //   const payload:any={
  //     soId:{
  //       id:this.soId
  //     },
  //     startTimeDate:this.startDateTime
  //     // startTimeDate:"2024-05-17"
  //   }
  //   console.log("Palyload",payload);

  //   this.layoutService.updateEndDatetime(payload)?.subscribe({
  //     next:(res:any)=>{
  //       if(res.status === 200){
  //         console.log("Updated Successfully");
  //         this.showButton=false
  //         // localStorage.setItem('attendance', JSON.stringify(null));
  //         this.attendance = { date: '', attendance: false };
  //         this.refreshService.setRefresh(true);

  //       }else if(res.status === 302){
  //         console.log("Date End Time Already update");
  //       }
  //       else{
  //         console.error("Faild to update", res.status)
  //       }
  //     },
  //     error: (err:any) => {
  //       console.log(err);
  //     }
  //   })
  // }



  // dayEnd(){
  //   this.updateEndDatetime();
  //   this.backButtonAlert()
  // }

  // async backButtonAlert() {
  //   const alert = await this.alertController.create({
  //     message: 'Thank you for Day End!',
  //     buttons: [
  //       {
  //         text: 'Close App',
  //         handler: () => {
  //           this.closeApp();
  //         },
  //       },
  //     ],
  //     backdropDismiss: false
  //   });
  //   await alert.present();
  // }

  // closeApp() {
  //   (navigator as any).app.exitApp();
  // }


  // ngOnDestroy() {
  //   localStorage.setItem('ActiveTab', JSON.stringify(null));
  // }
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

  goToMenuDtl(urlPath:string){
    console.log('in list menu clicked...');
    this.router.navigate([urlPath]);
  }


}



// fetchProfileImg() {
//   try {
//     let imgName = JSON.parse(localStorage?.getItem('profile_pic_name') || '');
//     console.log(imgName);

//     if (imgName !== null) {
//       const payload = {
//         imageName: imgName?.split('selfie/')[1],
//         // imageName: '',
//         formType: 'BA',
//       };
//       console.log('In fetchSelfieImages.........');

//       if (payload) {
//         this.profileService.fetchImages(payload)?.subscribe({
//           next: (res: any) => {
//             console.log(res);
//             this.createImageFromBlob(res);
//           },
//           error: (err: any) => {
//             console.log(err);
//           },
//         });
//       }
//     }
//   } catch (error) {
//     console.log(error);
//   }
// }
// showImageArr:any = []
// createImageFromBlob(image: Blob) {
//   let reader = new FileReader();
//   reader.addEventListener(
//     'load',
//     () => {
//       this.imageToShow = reader.result;
//       // this.showImageArr.push({imageSrc: reader.result })
//     },
//     false
//   );

//   if (image) {
//     reader.readAsDataURL(image);
//   }

//   return this.imageToShow;
// }

// callProfileRankData() {
//   const payload = {
//     userId: this.userDetails?.userId,
//     zoneId: this.outlet?.companyZone,
//     yearMonth: this.currentDate,
//   };

//   if (payload && this.userDetails !== undefined) {
//     this.profileService.fetchPendingAmntData(payload)?.subscribe({
//       next: (res: any) => {
//         console.log('res-->> ', res);
//         if (res.status === 200) {
//           this.profileRank = res?.data?.rank?.rank;
//         }
//       },
//       error: (err: any) => {
//         console.log(err);
//         if (err.error.status === 404) {
//         }
//         if (err.error.status === 500) {
//           this.errMsg = err.error.message;
//         }
//       },
//     });
//   }
// }
