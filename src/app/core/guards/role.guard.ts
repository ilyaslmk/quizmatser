import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = route => {
  const user = inject(AuthService).getCurrentUser();
  const router = inject(Router);
  if (!user) return router.parseUrl('/login');
  return user.role === route.data['role'] || router.parseUrl('/' + user.role);
};
