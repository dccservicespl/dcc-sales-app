import { Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-users',
    templateUrl: './main.page.html',
    styleUrls: ['./main.page.scss'],
})
export class MainPage {

    constructor(private router: Router,){
        console.log("Main Page...");
        
    }

    goToDashboard(){
        this.router.navigate(['/main']);
      }
 }
