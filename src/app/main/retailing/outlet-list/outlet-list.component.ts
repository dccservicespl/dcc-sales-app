import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-outlet-list',
  templateUrl: './outlet-list.component.html',
  styleUrls: ['./outlet-list.component.scss'],
})
export class OutletListComponent   {

  constructor(private route : Router) { }

  goToOutletDashboard(){
    this.route.navigate(['main/retailing/outlet-dashboard']);
  }

//  ionViewDidEnter(){
//   this.calloutletLit().subscribe({})

//  calloutletLit(){
//    return this.route.navigate(['main/retailing/outlet-list']);
//  }

}
