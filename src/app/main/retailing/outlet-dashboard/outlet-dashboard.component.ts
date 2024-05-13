import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-outlet-dashboard',
  templateUrl: './outlet-dashboard.component.html',
  styleUrls: ['./outlet-dashboard.component.scss'],
})
export class OutletDashboardComponent  {

  attendance:any
  outlet:any
  beatId:any

  constructor(private route : Router,
    private activatedRoute : ActivatedRoute
  ) { 
    this.outlet = JSON.parse(localStorage.getItem('outlet') || '');
    this.beatId = JSON.parse(localStorage.getItem('beatId') || '');
    
  }


  ionViewDidEnter(){
    this.attendance = JSON.parse(localStorage.getItem('attendance') || 'false');
    console.log("Currecnt attendance:", this.attendance);
    
  }
  gotoAttendance(){
    this.route.navigate(['/main/attendance']);

  }

  gotoBeginVisit(){
    this.route.navigate(['/main/retailing/outlet-dashboard/begin-visit-map',this.outlet.id]);
  }
  goToOutletList(){
    this.route.navigate(['/main/retailing/outlet-list',this.beatId]);
  }

}
