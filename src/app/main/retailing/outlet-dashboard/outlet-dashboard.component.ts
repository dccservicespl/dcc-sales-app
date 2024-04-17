import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-outlet-dashboard',
  templateUrl: './outlet-dashboard.component.html',
  styleUrls: ['./outlet-dashboard.component.scss'],
})
export class OutletDashboardComponent  {

  constructor(private route : Router) { }

  gotoAttendance(){
    this.route.navigate(['/main/attendance'])

  }



}
