import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent {
  isTypePassword: boolean = true;
  form: any = new FormGroup({});

  constructor(
    private route: Router,
    private authService: AuthenticationService
  ) {
    this.initFrom();
  }
  ionViewDidEnter() {}

  initFrom() {
    this.form = new FormGroup({
      username: new FormControl('', {
        validators: [Validators.required, Validators.minLength(7)],
      }),
      password: new FormControl('', {
        validators: [Validators.required, Validators.minLength(10)],
      }),
    });
  }

  onSubmit() {
    console.log('Login form values: ', this.form.value);
    if (!this.form.valid) return;
    // this.route.navigate(['/main']);
    else this.authService.login(this.form.value).subscribe({});
  }

  onChange() {
    this.isTypePassword = !this.isTypePassword;
  }
}
