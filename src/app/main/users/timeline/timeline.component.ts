import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss'],
})
export class TimelineComponent   {

  userDtl: any;
  soId:any
  timelineData: any[] = [];
  currentDate:any
  noDataFoundShow:boolean=false


  constructor(private userService :UserService,private datePipe: DatePipe) { 

    this.userDtl = JSON.parse(localStorage.getItem('userDetails') || '');
    this.soId=this.userDtl.userId
    console.log("So Id ", this.soId);
     this.currentDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd');
     console.log("Current Date",this.currentDate);
     
    
  }

  ngOnInit() {
    this.callTimeLine();   
  }

  callTimeLine() {
    const payload = {
      soId: this.soId,
      // activityDate: "2024-05-17"
      activityDate:this.currentDate
    };
  
    this.userService.fetchTimeLine(payload)?.subscribe({
      next: (data: any) => {
        console.log("Fetch Time Line", data);
  
        if (data.status === 200) {
          this.timelineData = data.data;
          console.log("After store data ",this.timelineData);
        } else {
          
          console.error('Failed to fetch:', data.status, data.message);
        }
      },
      error: (error: any) => {
        console.error("Error fetching timeline:", error);
        if (error.status === 404) {
          this.noDataFoundShow=true
          console.log("Specific error 406:", error);
        }
      },
    });
  }



}
