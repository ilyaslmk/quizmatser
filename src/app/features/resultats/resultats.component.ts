import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ResultatsService } from '../../core/services/resultats.service';
import { Resultat } from '../../shared/models/quiz.model';
import { CompteurDirective } from '../../shared/directives/compteur.directive';
import { TPipe } from '../../shared/pipes/t.pipe';

@Component({
  selector: 'app-resultats',
  standalone: true,
  imports: [TPipe, CompteurDirective],
  templateUrl: './resultats.component.html',
  styleUrl: './resultats.component.scss'
})
export class ResultatsComponent {

  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly resultats = inject(ResultatsService);

  readonly id = input.required<string>(); // paramètre de route

  // Un étudiant ne voit que ses propres résultats
  readonly resultat = computed(() => {
    const r = this.resultats.parId(this.id());
    return r && (this.auth.estProfesseur() || r.userId === this.auth.utilisateur()?.id) ? r : null;
  });

  readonly rejouable = computed(() => this.resultat()?.mode !== 'examen' || this.auth.estProfesseur());

  rejouer(r: Resultat): void {
    this.router.navigate([r.mode === 'examen' ? '/examen' : '/quiz', r.quizId]);
  }

  retourCatalogue(): void {
    this.router.navigate(['/catalogue']);
  }

  nombreCorrectes(r: Resultat): number {
    return r.details.filter(d => d.estCorrecte).length;
  }
}
