import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { UserService } from 'src/app/main/users/service/user.service';
import { AuthenticationService } from './authentication.service';
import { ToastController } from '@ionic/angular';

export const pendingRequestGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router)
  const authService = inject(AuthenticationService);
  const pendingRequest = inject(UserService);
  const toastController = inject(ToastController);
  const userId = authService.fetchUserId();

  return pendingRequest.checkPendingRequests(userId).pipe(
    switchMap((response: any) => {
      console.log('api Response:', response);
      // // If response is null or invalid, allow navigation
      // if (!response || !response.data || !Array.isArray(response.data)) {
      //   return true;
      // }
      // Check if any request is in 'Approval Pending' status
      const hasPendingRequest = response.data.some((item: any) => item.status === "Approval Pending");
      if (hasPendingRequest) {
        // Create a toast and return an Observable<boolean>
        return from(
          toastController.create({
            message: 'You have beat change pending requests.',
            duration: 5000, // 3 seconds
            position: 'top',
            color: 'danger'
          }).then(toast => {
            toast.present();
            router.navigate(['/main']);
            return false;
          })
        );
      }
      return of(true);
    }),
    catchError((error) => {
      console.error('Error processing pending requests:', error);
      return of(true);
    })
  );

};

