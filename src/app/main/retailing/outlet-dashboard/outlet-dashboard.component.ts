import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-outlet-dashboard',
  templateUrl: './outlet-dashboard.component.html',
  styleUrls: ['./outlet-dashboard.component.scss'],
})
export class OutletDashboardComponent  {

  constructor(private route : Router,
    private activatedRoute : ActivatedRoute
  ) { }

  outletId = this.activatedRoute.snapshot.params['id'];
  outletName = this.activatedRoute.snapshot.params['outletName'];

  gotoAttendance(){
    this.route.navigate(['/main/attendance',this.outletId,this.outletName])

  }



}
