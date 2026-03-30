import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-outlet-list',
  templateUrl: './outlet-list.component.html',
  styleUrls: ['./outlet-list.component.scss'],
})
export class OutletListComponent {
  fromModule: string | null = null;
  basePath: string = '';
  outletListTotal: any = [];
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private outletDetailService: OutletDetailService,
    private alertController: AlertController
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    // this.beat = JSON.parse(localStorage.getItem('beat') || '');
    this.planDetails = JSON.parse(localStorage.getItem('tourPlanDtlId') || '');
    this.fromModule =
      this.activateRoute.snapshot.queryParamMap.get('from');

    if (this.fromModule === 'jointWork') {
      this.basePath = '/main/joint-work';
    } else {
      this.basePath = '/main/retailing';
    }

  }


  beatId: any;
  userDetails: any;
  outletList: any = [];
  outletListArr = new Array(10);
  loaded = false;
  noDataFound = false;
  searchText: any;
  beat: any;
  beatName: any;
  planDetails: any;

  goToOutletDashboard() {
    // this.route.navigate(['main/joint-work/outlet-dashboard']);
    this.route.navigate(
      [`${this.basePath}/outlet-dashboard`],
      {
        queryParams: { from: this.fromModule },
      }
    );
  }

  ionViewDidEnter() {
    this.calloutletList()?.subscribe({});
    this.beatName = this.planDetails?.beatTypeMapiing?.beatId?.beatName;
    // this. outletDetailService.updateDataList(this.outletList);
  }

  gotoOutletDetail(outlet: any) {
    this.outletDetailService.updateDataList(outlet);
    localStorage.setItem('outlet', JSON.stringify(outlet));
    localStorage.setItem('outletActivity', JSON.stringify(''));
    console.log('outlet id--->', outlet.id);
    // this.route.navigate(['/main/joint-work/outlet-dashboard', outlet.id]);
    this.route.navigate(
      [`${this.basePath}/outlet-dashboard`, outlet.id],
      { queryParams: { from: this.fromModule } }
    );
  }

  calloutletList() {
    this.beatId = this.activateRoute.snapshot.params['beatId'];
    console.log(
      'beatid and xone id--->',
      this.beatId,
      this.userDetails?.zoneId
    );
    this.loaded = false;
    this.segmentsList = [];
    const response = this.retailingService
      .fetchOutletList(this.beatId, this.userDetails?.zoneId)
      ?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log(res?.data);
            this.outletListTotal = res?.data;
            this.arrangeTabsData(res?.data);
            if (this.outletListTotal?.length === 0) this.noDataFound = true;
          } else {
            this.outletList = [];
            this.loaded = false;
          }

          return res?.data;
        }),
        map((res: any) => {
          this.segmentsList = [...new Set(this.segmentsList)];
          console.log('segement List->', this.segmentsList);
          return res;
        }),
        map((res: any) => {
          // this.segmentChangedDefault('Not Visited');
          console.log('Result--->', res);

          const soOutletvisitTypes: string[] = res.map(
            (elem: any) => elem?.soOutletvisitType
          );
          // if(soOutletvisitTypes?.length === 1){
          //   this.segmentChangedDefault(soOutletvisitTypes[0]);
          // }else if(soOutletvisitTypes?.length === 0){
          //   this.segmentChangedDefault('Not Visited');
          // }
          // this.loaded = true;
          return soOutletvisitTypes;
        }),
        map((res: any) => {
          console.log(res);

          this.segmentChangedDefault(res[0]);
          // if(res?.length === 1){
          //   this.segmentChangedDefault(res[0]);
          // }else{
          //   this.segmentChangedDefault('Not Visited');
          // }
          this.loaded = true;
        }),
        catchError((err: any) => {
          console.log(err);
          this.loaded = true;
          return throwError(() => err);
        })
      );
    return response;
  }

  segmentsList: any = [];
  arrangeTabsData(outlets: any) {
    outlets.forEach((element: any) => {
      this.segmentsList.push(element?.soOutletvisitType);
    });
  }

  segmentChangedDefault(event: any) {
    console.log(event);

    this.outletList = this.outletListTotal.filter((element: any) => {
      return element?.soOutletvisitType === event;
    });
  }

  segmentChanged(event: any) {
    this.outletList = this.outletListTotal.filter((element: any) => {
      return element?.soOutletvisitType === event?.detail.value;
    });
  }

  createOutlet() {
    this.route.navigate(
      [`${this.basePath}/outlet/add-outlet`],
      {
        queryParams: { from: this.fromModule },
      }
    );
  }


  // async goToBackPage() {
  //   this.alertController
  //     .create({
  //       // header: 'Store Check-Out',
  //       // subHeader: 'Enter information requested',
  //       message: 'Are you sure you want to Exit?',
  //       buttons: [
  //         {
  //           text: 'Cancel',
  //           handler: (data: any) => {
  //             console.log('Canceled', data);
  //           },
  //         },
  //         {
  //           text: 'Ok',
  //           handler: async (data: any) => {
  //             this.route.navigate(['/main/joint-work/beat-list']);
  //           },
  //         },
  //       ],
  //     })
  //     .then((res: any) => {
  //       res.present();
  //     });
  // }

  async goToBackPage() {
    let backUrl = '/main';

    if (this.fromModule === 'retailing') {
      backUrl = '/main';
    } else if (this.fromModule === 'jointWork') {
      backUrl = '/main/joint-work/beat-list';
    }

    const alert = await this.alertController.create({
      message: 'Are you sure you want to Exit?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Ok',
          handler: () => this.route.navigate([backUrl]),
        },
      ],
    });

    await alert.present();
  }
}
