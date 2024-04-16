import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-retailing-dashboard',
  templateUrl: './retailing-dashboard.component.html',
  styleUrls: ['./retailing-dashboard.component.scss'],
})
export class RetailingDashboardComponent  {

  constructor(private router : Router) { }

  gotoBeatList(){
    this.router.navigate(['main/retailing/beat-list']);
  }

}
