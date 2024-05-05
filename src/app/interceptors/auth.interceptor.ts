import {
  HttpClient,
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpHeaders,
  HttpInterceptor,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpService } from '../shared/service/http.service';
import { catchError, Observable, switchMap, throwError } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  static accessToken = '';
  refresh = false;
  skipInterceptor: any;

  constructor(
    private http: HttpClient,
    private httpService: HttpService,
    private router: Router
  ) {}

  omitCalls = ['auth', 'user/generateTokenSo', 'api.countrystatecity.in'];

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    this.omitCalls.forEach((api) => {
      // console.log("req.url--> ", req.url, " -> ", api);
      if (request.url.includes(api)) {
        // console.log(api);

        this.skipInterceptor = true;
      }
    });
    const req = request.clone({
      setHeaders: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
    });
    if (this.skipInterceptor) {
      const headers = req.headers.delete('Authorization');
      console.log('skipInterceptor');
      this.skipInterceptor = false;
      return next.handle(req.clone({ headers }));
    }

    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        console.log(err.error);
        //  && !this.refresh
        if (err.error.status === 401) {
          this.refresh = true;
          // this.router.navigate(['']);
          let headers = new HttpHeaders();
          // headers.append('X-Rrefresh', `${localStorage.getItem('refreshToken')}`);
          return this.http
            .get(`${this.httpService.baseUrl}/api/user/refresh`, {
              headers: {
                'X-Refresh': `${localStorage.getItem('refreshToken')}`,
              },
            })
            .pipe(
              switchMap((res: any) => {
                AuthInterceptor.accessToken = res.data.token;
                localStorage.setItem('accessToken', res.data);
                localStorage.setItem('refreshToken', res.data2);
                return next.handle(
                  request.clone({
                    setHeaders: {
                      Authorization: `Bearer ${localStorage.getItem(
                        'accessToken'
                      )}`,
                    },
                  })
                );
              })
            );
        }
        this.refresh = false;
        return throwError(() => err);
      })
    );
  }
}
