import { TPipe } from '../../shared/pipes/t.pipe';

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompteurDirective } from '../../shared/directives/compteur.directive';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink, TPipe, CompteurDirective],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {
  protected readonly auth = inject(AuthService);

  // L'étape 2 (« Créer ») est réservée au professeur
  cle(n: number): string {
    return n === 2 && !this.auth.estProfesseur() ? 'accueil.f2e' : 'accueil.f' + n;
  }
}
