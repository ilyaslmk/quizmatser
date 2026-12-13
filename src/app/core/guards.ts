import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

export const connecte: CanActivateFn = () =>
  inject(AuthService).utilisateur() ? true : inject(Router).createUrlTree(['/connexion']);

export const professeur: CanActivateFn = () =>
  inject(AuthService).estProfesseur() ? true : inject(Router).createUrlTree(['/']);

export const invite: CanActivateFn = () =>
  inject(AuthService).utilisateur() ? inject(Router).createUrlTree(['/']) : true;
