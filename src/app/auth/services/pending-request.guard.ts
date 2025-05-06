import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { UserService } from 'src/app/main/users/service/user.service';
import { AuthenticationService } from './authentication.service';
import { ToastController } from '@ionic/angular';
import { DatePipe } from '@angular/common';

export const pendingRequestGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const router = inject(Router);
  const authService = inject(AuthenticationService);
  const pendingRequest = inject(UserService);
  const toastController = inject(ToastController);
  const userId = authService.fetchUserId();
  const datePipe = inject(DatePipe);
  const currDate = datePipe.transform(new Date(), 'YYYY-MM-dd');

  // return pendingRequest.checkPendingRequests(userId).pipe(
  //   switchMap((response: any) => {
  //     console.log('api Response:', response);
  //     // // If response is null or invalid, allow navigation
  //     // if (!response || !response.data || !Array.isArray(response.data)) {
  //     //   return true;
  //     // }
  //     // Check if any request is in 'Approval Pending' status
  //     const hasPendingRequest = response.data.some((item: any) => item.status === "Approval Pending");
  //     if (hasPendingRequest) {
  //       // Create a toast and return an Observable<boolean>
  //       return from(
  //         toastController.create({
  //           message: 'You have beat change pending requests.',
  //           duration: 5000, // 3 seconds
  //           position: 'top',
  //           color: 'danger'
  //         }).then(toast => {
  //           toast.present();
  //           router.navigate(['/main']);
  //           return false;
  //         })
  //       );
  //     }
  //     return of(true);
  //   }),
  //   catchError((error) => {
  //     console.error('Error processing pending requests:', error);
  //     return of(true);
  //   })
  // );

  return pendingRequest.checkCurrentDayTourPlan(userId, currDate).pipe(
    switchMap((tourPlanRes: any) => {
      // const hasTourPlan = tourPlanRes?.status === 200 && tourPlanRes?.data;
      const hasTourPlan = tourPlanRes?.status === 200 && tourPlanRes?.data;

      if (!hasTourPlan) {
        return toastController
          .create({
            message: 'No tour plan found. Please create a new tour plan.',
            duration: 3000,
            position: 'top',
            color: 'warning',
          })
          .then((toast) => {
            toast.present();
            router.navigate(['/main']);
            return false;
          });
      }

      return pendingRequest.checkPendingRequests(userId).pipe(
        switchMap((response: any) => {
          const hasPending = response?.data?.some(
            (item: any) => item.status === 'Approval Pending'
          );

          if (hasPending) {
            return toastController
              .create({
                message: 'You have beat change pending requests.',
                duration: 3000,
                position: 'top',
                color: 'danger',
              })
              .then((toast) => {
                toast.present();
                router.navigate(['/main']);
                return false;
              });
          }

          return of(true);
        })
      );
    }),
    catchError((err) => {
      console.error('Guard error:', err);
      return of(true); // allow navigation on API failure
    })
  );
};
