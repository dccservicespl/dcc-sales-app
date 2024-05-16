import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';
import { timer } from 'rxjs';
import { OutletDetailService } from 'src/app/shared/service/outlet-detail.service';

@Component({
  selector: 'app-office-work-start-end',
  templateUrl: './office-work-start-end.component.html',
  styleUrls: ['./office-work-start-end.component.scss'],
})
export class OfficeWorkStartEndComponent {

  reasonData:any
  time:any
  humnaReadable :any
  ms:any='0'+ 0;
  sec: any = '0'+0;
  min: any = '0'+0;
  hr:any = '0'+0;
  startTimer:any
  running=false
  stopwatchValue: string = '';
  


  constructor(private outletDetailService: OutletDetailService,
    private router: Router) {
  }


  ngOnInit() {
    this.outletDetailService.getDataList().subscribe(data=>{
      this.reasonData = data
      console.log("Official Reasin start and end--->",this.reasonData);
    })
    this.start()
    
  }

  start(){
    this.startTimer = setInterval(()=>{
      this.ms++;
      this.ms=this.ms < 10 ? '0'+this.ms : this.ms;
      if(this.ms === 100){
        this.sec++;
        this.sec=this.sec < 10 ? '0'+this.sec : this.sec;
        this.ms='0'+0;
      }
      if(this.sec === 60){
        this.min++;
        this.min=this.min < 10 ? '0'+this.min : this.min;
        this.sec='0'+0;
      }
      if(this.min === 60){
        this.hr++;
        this.hr=this.hr < 10 ? '0'+this.hr : this.hr;
        this.min='0'+0;
      }
      this.stopwatchValue = `${this.hr}:${this.min}:${this.sec}`;
    },10);
  }

  goToNextPage(){
    this.router.navigate(['/main'])
    console.log("Official Work ",this.stopwatchValue);
    
  }


  
}
