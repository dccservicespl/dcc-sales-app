import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { Observable, map, shareReplay, timer } from 'rxjs';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent {
  greeting !: string;
  currDate !: Date;
  // new: any;

  constructor(private router : Router, private loadingControler : LoadingController) { }


  ionViewDidEnter(){
    this.getGreeting();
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
      routing:'/main/retailing/beat-list',  boxclass:"color_box8"
    },
    {
      id:2, name: 'Official Work', src:'assets/images/Official-Work.png', page:'',
      routing:'/main/officialWork/officialWorkType' , boxclass:"color_box6"
    },
    {
      id:3, name: 'Joint Work', src:'assets/images/joint-work.png', page:'',
      routing:'', boxclass:"color_box5"
    },
    {
      id:4, name: 'Mark Leave', src:'assets/images/mark-leave.png', page:'',
      routing:'', boxclass:"color_box4"
    }
  ];

  getGreeting(): void {
    this.currDate = new Date();
    const hours = this.currDate.getHours();

    if (hours < 12) {
      this.greeting = 'Good Morning!';
    } else if (hours < 18) {
      this.greeting = 'Good Afternoon!';
    } else {
      this.greeting = 'Good Evening!';
    }
  }

  private _time$: Observable<Date> = timer(0, 1000).pipe(
    map(tick => new Date()),
    shareReplay(1)
  );
  
  get time() {
    return this._time$;
  }

  
  }
