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
  latitude = this.activatedRoute.snapshot.params['latitude'];
  longitude = this.activatedRoute.snapshot.params['longitude'];

  gotoAttendance(){
    console.log("latitude ", this.latitude);
    console.log("longitude ", this.longitude);
    console.log("outletId ", this.outletId);
    console.log("outletName ", this.outletName);
    
    
    this.route.navigate(['/main/attendance',this.outletId,this.outletName,this.latitude,this.longitude]);

  }

  gotoBeginVisit(){
    this.route.navigate(['/main/retailing/outlet-dashboard/begin-visit-map',this.outletId,this.outletName,this.latitude,this.longitude]);
  }

}
