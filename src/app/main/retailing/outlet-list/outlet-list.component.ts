import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';

@Component({
  selector: 'app-outlet-list',
  templateUrl: './outlet-list.component.html',
  styleUrls: ['./outlet-list.component.scss'],
})
export class OutletListComponent {
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService,
    private outletDetailService: OutletDetailService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
    this.beat=JSON.parse(localStorage.getItem('beat') || '');
  }

  beatId: any;
  userDetails: any;
  outletList: any = [];
  outletListArr = new Array(10);
  loaded = false;
  searchText:any
  beat:any;
  beatName:any

  goToOutletDashboard(){
    this.route.navigate(['main/retailing/outlet-dashboard']);
  }

  


  ionViewDidEnter() {
    this.calloutletList()?.subscribe({});
    this.beatName = this.beat.name
    
    // this. outletDetailService.updateDataList(this.outletList);
  }

  gotoOutletDetail(outlet: any) {
    this.outletDetailService.updateDataList(outlet);
    localStorage.setItem('outlet',JSON.stringify(outlet));
    localStorage.setItem('outletActivity',JSON.stringify(""));
    console.log("outlet id--->",outlet.id);
    this.route.navigate(['/main/retailing/outlet-dashboard', outlet.id]);
  }
  

  calloutletList() {
    this.beatId = this.activateRoute.snapshot.params['beatId'];
    console.log("beatid and xone id--->",this.beatId, this.userDetails?.zoneId);
    this.loaded = false;
    const response = this.retailingService
      .fetchOutletList(this.beatId, this.userDetails?.zoneId)
      ?.pipe(
        map((res: any) => {
          if (res.status === 200) {
            console.log(res?.data);
            this.outletList = res?.data;
            this.loaded = true;
          } else {
            this.outletList = [];
            this.loaded = false;
          }
        }),
        catchError((err: any) => {
          console.log(err);
          this.loaded = true
          return throwError(() => err);
          
        })
      );
    return response;
  }
}
