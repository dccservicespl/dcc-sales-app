import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';

@Component({
  selector: 'app-outlet-list',
  templateUrl: './outlet-list.component.html',
  styleUrls: ['./outlet-list.component.scss'],
})
export class OutletListComponent {
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  goToOutletDashboard(){
    this.route.navigate(['main/retailing/outlet-dashboard']);
  }

  beatId: any;
  userDetails: any;
  outletList: any = [];
  outletListArr = new Array(10);
  loaded = false;
  // beatName = this.activateRoute.snapshot.params['beatName'];

  ngOnInit() {
    this.calloutletLit()?.subscribe({});
  }

  ionViewDidEnter() {
    this.calloutletLit()?.subscribe({});
  }

  calloutletLit() {
    this.beatId = this.activateRoute.snapshot.params['id'];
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
