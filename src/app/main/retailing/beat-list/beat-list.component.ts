import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RetailingService } from '../service/retailing.service';
import { catchError, map, throwError } from 'rxjs';

@Component({
  selector: 'app-beat-list',
  templateUrl: './beat-list.component.html',
  styleUrls: ['./beat-list.component.scss'],
})
export class BeatListComponent {
  constructor(
    private route: Router,
    private activateRoute: ActivatedRoute,
    private retailingService: RetailingService
  ) {
    this.userDetails = JSON.parse(localStorage.getItem('userDetails') || '');
  }

  loaded = false;
  beatList: any = [];
  userDetails: any;
  beatListArr = new Array(10);
  // gotoOutlet(){
  //   this.route.navigate(['main/retailing/outlet-list']);
  // }

  ionViewDidEnter() {
    this.callBeatList()?.subscribe({});
  }

  callBeatList() {
    // const soId = this.activateRoute.snapshot.params['id'];
    const soId = this.userDetails?.userId;
    this.loaded = false;
    const response = this.retailingService.fetchBeatList(soId)?.pipe(
      map((res: any) => {
        if (res.status === 200) {
          console.log(res?.data);
          this.beatList = res?.data;
          this.loaded = true;
        } else {
          this.beatList = [];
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

  callAddBeat() {
    // const payload = {
    //   id: 2,
    //   beatId: 8,
    //   beatName: 'ALIPUR',
    //   user: this.userDetails?.userId,
    // };
  
    // this.retailingService.addBeat(payload)?.subscribe({
    //   next: (res: any) => {
    //     console.log('Beat added successfully:', res);
    //     // Optionally, you can perform further actions upon successful addition
    //   },
    //   error: (error: any) => {
    //     console.error('Beat Already Associated with this user!', error);
    //   }
    // });
  }
  
}
