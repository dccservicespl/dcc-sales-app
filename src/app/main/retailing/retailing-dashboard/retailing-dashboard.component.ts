import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-retailing-dashboard',
  templateUrl: './retailing-dashboard.component.html',
  styleUrls: ['./retailing-dashboard.component.scss'],
})
export class RetailingDashboardComponent  {

  constructor(private router : Router,
    private loadingControler : LoadingController) { }


  ionViewDidEnter(){
    this.loadingControler.create({
      message:'Please wait...',
      spinner:'crescent',
      duration:1000
    }).then((loading)=>{
      loading.present();
    })
  }
  gotoBeatList(){
    this.router.navigate(['main/retailing/beat-list']);
  }

}
