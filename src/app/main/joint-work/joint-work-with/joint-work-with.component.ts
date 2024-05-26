import { Component, OnInit } from '@angular/core';
import { JointWorkService } from '../service/jointwork.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ModalController, ToastController } from '@ionic/angular';
import { map, catchError, throwError } from 'rxjs';

@Component({
  selector: 'app-joint-work-with',
  templateUrl: './joint-work-with.component.html',
  styleUrls: ['./joint-work-with.component.scss'],
})
export class JointWorkWithComponent  implements OnInit {
  
  loaded = false;
  distributorList: any = [];
  userDetails: any;
  distributorListArr = new Array(10);

  constructor(
    private jointWorkService: JointWorkService,
    private route: Router,
    private activateRoute: ActivatedRoute,
    private modalControll : ModalController,
    private toastController: ToastController
  ) { 
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  ngOnInit() {
    console.log();
    
  }

  ionViewDidEnter() {
    this.callDistributorList()?.subscribe({});
  }

  callDistributorList() {
    // const soId = this.activateRoute.snapshot.params['id'];
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.jointWorkService.fetchDistributorDetails(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.distributorList = res?.data;
          this.loaded = true;
        } else {
          this.distributorList = [];
          this.loaded = true;
        }
      }),
      catchError((err: any) => {
        console.log(err);
        this.loaded = false;
        return throwError(() => err);
      })
    );
    return response;
  }

  async presentToast(msg:any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'top',
    });
  
    await toast.present();
  }

}
