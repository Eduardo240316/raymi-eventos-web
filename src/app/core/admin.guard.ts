import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
export const adminGuard:CanMatchFn=()=>inject(AuthService).isAdmin()?true:inject(Router).createUrlTree(['/login'],{queryParams:{admin:1}});
