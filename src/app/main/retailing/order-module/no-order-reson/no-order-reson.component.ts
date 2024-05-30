import { Component, OnInit } from '@angular/core';
import { RetailingService } from '../../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { REACTIVE_NODE } from '@angular/core/primitives/signals';
import { Router } from '@angular/router';
import { AlertController, Platform, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-no-order-reson',
  templateUrl: './no-order-reson.component.html',
  styleUrls: ['./no-order-reson.component.scss'],
})
export class NoOrderResonComponent {
  existingOutletActivity: any;
  beatId: any;
  outletId: any;
  constructor(private retailingService: RetailingService, private router: Router,
    private toastController: ToastController, private alertController: AlertController,
    private platform: Platform
  ) {
    this.noResonSubCategory(0);
    this.existingOutletActivity = JSON.parse(localStorage.getItem('outletActivity') || '');
    console.log('this.existingOutletActivity-->> ', this.existingOutletActivity);
    this.outletId = JSON.parse(localStorage.getItem('outlet') || '');
    this.beatId = JSON.parse(localStorage.getItem('beatId') || '');

    this.platform.backButton.subscribeWithPriority(10, () => {
      this.goToBackPage();
    });
  }

  noOrderReason: any[] = [
  //   {
  //     id: 1,
  //     name: 'Product Related Issue',
  //   },
  //   {
  //     id: 2,
  //     name: 'Distributor Related Issue',
  //   },
  //   {
  //     id: 3,
  //     name: 'Company Related Issue',
  //   },
  //   {
  //     id: 4,
  //     name: 'Competitior Related Issue',
  //   },
  //   {
  //     id: 5,
  //     name: 'Shop Related Issue',
  //   },
  //   {
  //     id: 6,
  //     name: 'More Factors',
  //   },
  ];

  reasonList:any
  showSubReason:boolean=false
  rootreasonName!:string


  noResonSubCategory(id: number, reasonName ?: any ) {
    console.log(id);
    // const selectedReason = this.noOrderReason.find(reason => reason.id === id);
    // this.rootreasonName = selectedReason ? selectedReason.name : ''
    if(id !== 0){
      this.rootreasonName = reasonName
    }
    
    this.retailingService.fetchNoReasonCategory(id)?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log(res.data);
            return res.data; 
          } else {
            throw new Error('Unexpected status code');
          }
        }),
        catchError((err: any) => {
          console.log(err);
          return throwError(() => err);
        })
      )
      .subscribe({
        next: (data: any) => {
          if(id === 0){
            this.noOrderReason = data;
            this.showSubReason = false;
          }else{
            this.reasonList = data;
            this.showSubReason = true
            console.log("reasonList---->",this.reasonList);
          }
          
        },
        error: (error: any) => {
        }
      });
  }

  submitNoOrder(reason:any){
    if(reason){
      this.saveActivity(reason);
    }
  }

  saveActivity(reason:any){
    const payload = this.existingOutletActivity;
    payload.systemRemarks = 'No Order Reasson: ' + this.rootreasonName + ' --> ' + reason?.noOrderReason;
    payload.endTimeDate = new Date().toISOString();
    payload.dailyActivityId = {"id": 11},
    payload.noOrderReasonId = {"id": reason?.id}
    if(payload){
      this.retailingService.saveSoActivity(payload).subscribe((res:any)=> {
        if(res.status === 200){
          console.log(res?.data);
          localStorage.setItem('outletActivity','');
          this.presentToast(
            `No Order Entry saved successfully.`
          );
          this.router.navigate(['/main/retailing/outlet-list',this.beatId])
        }
      }),
      (err:any) => {
        console.log(err);
        
      }
    }
  }

  toggleShowReason(){
    if(this.showSubReason)
        this.showSubReason =false  
    else 
        this.goToBackPage();
  }

  async goToBackPage() {
    this.alertController.create({
      message: 'Are you sure Exit? Yout Data will be lost!',
      buttons: [
        {
          text: 'Cancel',
          handler: (data: any) => {},
        },
        {
          text: 'Ok',
          handler: async (data: any) => {
            this.router.navigate(['/main/retailing/outlet-dashboard',this.outletId?.id])
          },
        },
      ],
    }).then((res:any) => {
      res.present();
    })
  }

  async presentToast(smg: any) {
    const toast = await this.toastController.create({
      message: `${smg}`,
      duration: 1500,
      position: 'bottom',
    });

    await toast.present();
  }

}
