import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UpdateService } from 'src/app/auth/services/update.service';
import { RefreshService } from 'src/app/shared/service/refresh.service';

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
      title: "Today's Activity",
      url: '/main/users/todaysActivity',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    },
    {
      title: 'Timeline',
      url: '/main/users/timeline',
      icon: 'bookmark',
      image: 'bookmarks-outline.svg',
    }

    
    // {
    //   title: 'Monthly Target',
    //   url: '/users/profile/achievement',
    //   icon: 'card',
    //   image: 'achievement-icon2.png',
    // },
    // {
    //   title: 'Products',
    //   url: '/users/product',
    //   icon: 'bag-handle',
    //   image: 'product-icon4.png',
    // },
    // {
    //   title: 'Purchase History',
    //   url: '/users/purchase/purchase-history',
    //   icon: 'card',
    //   image: 'Purchase-Entry.png',
    // },
    // {
    //   title: 'Purchase Return',
    //   url: '/users/purchase/purchase-return',
    //   icon: 'card',
    //   image: 'Purchase-return.png',
    // },
    // {
    //   title: 'Sales History',
    //   url: '/users/sales/sales-history',
    //   icon: 'bag-handle',
    //   image: 'Sales-Entry.png',
    // },
    // {
    //   title: 'Sales Return',
    //   url: '/users/sales/sales-return',
    //   icon: 'bag-handle',
    //   image: 'Sale-return.png',
    // },
  ];
  userDetails: any;
  currentDate: any;
  outlet: any;
  profileRank: any;
  errMsg: any = '';
  appVersion: string = '';
  imageToShow: any = '';

  constructor(
    private refreshService: RefreshService,
    // private profileService: ProfileService,
    private datePipe: DatePipe,
    private updateService: UpdateService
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