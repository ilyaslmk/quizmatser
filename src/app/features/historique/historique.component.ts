import { TPipe } from '../../shared/pipes/t.pipe';
import { Component, inject, signal, computed } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ResultatsService } from '../../core/services/resultats.service';
import { Resultat } from '../../shared/models/quiz.model';
import { CompteurDirective } from '../../shared/directives/compteur.directive';

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [DatePipe, DecimalPipe, RouterLink, TPipe, CompteurDirective],
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent {

  private readonly resultats = inject(ResultatsService);
  protected readonly auth = inject(AuthService);
  private readonly userId = this.auth.utilisateur()!.id;

  // Le professeur voit les résultats de tous, un étudiant seulement les siens
  historique = signal<Resultat[]>(this.lire());

  totalBonnesReponses = computed(() =>
    this.historique().reduce((total, resultat) => total + resultat.score, 0));

  supprimable = computed(() =>
    this.historique().some(r => r.mode !== 'examen' && r.userId === this.userId));

  supprimerHistorique(): void {
    this.resultats.supprimerTd(this.userId);
    this.historique.set(this.lire());
  }

  private lire(): Resultat[] {
    return this.resultats.historique()
      .filter(r => this.auth.estProfesseur() || r.userId === this.userId);
  }
}
