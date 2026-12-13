import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { LangueSelectorComponent } from '../../shared/components/langue-selector/langue-selector.component';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [FormsModule, RouterLink, TPipe, LangueSelectorComponent, ThemeToggleComponent],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.scss'
})
export class ConnexionComponent {

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly prof = inject(ActivatedRoute).snapshot.data['espace'] === 'professeur';
  readonly inscription = signal(false);
  readonly erreur = signal<string | null>(null);

  nom = '';
  email = '';
  apogee = '';
  motDePasse = '';

  onglet(inscription: boolean): void {
    this.inscription.set(inscription);
    this.erreur.set(null);
  }

  valider(): void {
    const erreur = this.prof
      ? this.auth.connecterProfesseur(this.email, this.motDePasse)
      : this.inscription()
        ? this.auth.inscrireEtudiant(this.nom, this.email, this.apogee)
        : this.auth.connecterEtudiant(this.email, this.apogee);

    this.erreur.set(erreur);
    if (!erreur) this.router.navigate(['/']);
  }
}
