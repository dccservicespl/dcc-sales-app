import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AuthenticationService } from './authentication.service';

export const authGuard: CanActivateFn = 
(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
const router = inject(Router);
const authService = inject(AuthenticationService);
const jwt = authService.fetchJwt();
if(jwt)
  return true;
router.navigate(['']);
return false;
};
