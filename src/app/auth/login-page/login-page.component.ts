import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent  {

  constructor(private route: Router) { }

  onSubmit(){
    this.route.navigate(['/main/dashboard']);
  }



}
