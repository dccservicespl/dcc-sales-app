import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, LoadingController, ModalController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent {

  constructor(private router : Router, private loadingControler : LoadingController) { }


  ionViewDidEnter(){
    this.loadingControler.create({
      message:'Please wait...',
      spinner:'crescent',
      duration:1000
    }).then((loading)=>{
      loading.present();
    })
  }
  navigateToRetailing(){
    this.router.navigate(['main/retailing/beat-list']);
  }

  features: any[] = [
    {
      id:1, name: 'Retailing', src:'assets/images/retailing.png', page:'',
      routing:'/main/retailing', color: '#8cc844' 
    },
    {
      id:2, name: 'Official Work', src:'assets/images/Official-Work.png', page:'',
      routing:'' , color: '#f6782c'
    },
    {
      id:3, name: 'Joint Work', src:'assets/images/joint-work.png', page:'',
      routing:'', color: '#8495c1'
    },
    {
      id:4, name: 'Mark Leave', src:'assets/images/mark-leave.png', page:'',
      routing:'', color:'#742a81'
    }
  ]

  
  }
