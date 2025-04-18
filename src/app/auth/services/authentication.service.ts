import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NavController, Platform, ToastController } from '@ionic/angular';
import {
  BehaviorSubject,
  catchError,
  map,
  mergeMap,
  Observable,
  throwError,
} from 'rxjs';
import { AuthInterceptor } from 'src/app/interceptors/auth.interceptor';
import { HttpService } from 'src/app/shared/service/http.service';
import { RefreshService } from 'src/app/shared/service/refresh.service';
import { Preferences } from '@capacitor/preferences';

const TOKEN_KEY = 'my-token';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  isAuthenticated: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );
  token = '';

  authenticationState: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );

  constructor(
    private router: Router,
    private httpService: HttpService,
    private toastController: ToastController,
    private http: HttpClient,
    private platform: Platform,
    private navController: NavController,
    private refreshService: RefreshService
  ) {
    this.loadToken();
    this.platform.ready().then(async () => {
      this.checkToken();
    });
  }

  fetchJwt() {
    return localStorage.getItem('accessToken')?.toString();
  }
  fetchUserId(){
    let userDetailsString: any = localStorage.getItem('userDetails');
    if (userDetailsString) {
      try {
        const userDetails = JSON.parse(userDetailsString);
        return userDetails?.userId ?? null; // return userId if exists, otherwise null
      } catch (error) {
        console.error('Error parsing userDetails from localStorage:', error);
        return null;
      }

  }
}

  checkToken() {
    let userDetails: any = localStorage.getItem('userDetails');

    if (userDetails !== null) {
      userDetails = JSON.parse(userDetails);
      // JSON.parse(localStorage?.getItem('userDetails') || '')
      this.fetchUesrById(userDetails?.userId).subscribe({
        next: (res: any) => {
          if (res.status === 200) {
            // this.authenticationState.next(true);
            // this.navController.navigateRoot(['/main']);
          }
        },
      });
    } else {
      // this.authenticationState.next(false);
      this.router.navigate(['']);
    }
  }

  refresh() {
    this.refreshService.setRefresh(false);
  }

  isAuthenticatedCheck() {
    return this.authenticationState.value;
  }

  async loadToken() {
    const token = await Preferences.get({ key: TOKEN_KEY });
    if (token && token.value) {
      console.log('set token: ', token.value);
      this.token = token.value;
      this.isAuthenticated.next(true);
    } else {
      this.isAuthenticated.next(false);
    }
  }

  fetchUesrById(userId: any) {
    return this.http.get(`${this.httpService.baseUrl}/api/user/${+userId}`);
  }

  login(payload: any) {
    const response = this.generateToken(payload).pipe(
      map((res: any) => {
        AuthInterceptor.accessToken = res.data.token;
        localStorage.setItem('accessToken', res.data.token);
        localStorage.setItem('refreshToken', res.data.refreshToken);
        localStorage.setItem('profile_pic_name', JSON.stringify(''));
        localStorage.setItem('userDetails', JSON.stringify(''));

        // const activeTab = {
        //   date: '',
        //   activity: '',
        // };
        // localStorage.setItem('activeTab', JSON.stringify(activeTab));
        return res;
      }),
      catchError((err) => {
        console.log('error', err);
        if (err.error.status === 401) {
          this.presentToast(err.error.message);
        }
        return throwError(() => err);
      }),

      mergeMap(() => {
        return this.fetchUserDetails();
      }),
      map((res: any) => {
        this.router.navigate(['/main']);
      })
    );

    return response;
  }

  fetchUserDetails() {
    return this.fetchuserDetails().pipe(
      map((res: any) => {
        console.log("User Details:",res);
        // this.outletsArr = res.data?.assotiateOutletList;
        const userDetails = {
          userId: res.data?.id,
          userName: res.data?.fullName,
          userCode: res.data?.userCred.username,
          assotiateOutletList: res.data?.assotiateOutletList,
          userType: res.data?.userType,
          zoneId:res.data?.companyZone.id

        };

        localStorage.setItem('userDetails', JSON.stringify(userDetails));
        // this.refreshService.setLocalDataCheck(true);
      })
    );
  }

  fetchuserDetails(): Observable<Object> {
    return this.httpService.get('/api/user/fetchUserDetails');
  }

  async presentToast(msg: any) {
    const toast = await this.toastController.create({
      message: `${msg}`,
      duration: 1500,
      position: 'bottom',
    });

    await toast.present();
  }

  generateToken(payload: any) {
    console.log(payload);
    return this.http.post(
      `${this.httpService.baseUrl}/api/user/generateTokenSo`,
      payload,
      { withCredentials: true }
    );
  }
  isLoggedIn(): boolean {
    // Replace with real logic, like checking a token
    return !!localStorage.getItem('accessToken');
  }
}
