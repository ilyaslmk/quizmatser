import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { Resultat } from '../../shared/models/quiz.model';
import { TPipe } from '../../core/services/i18n.service';

@Component({
  selector: 'app-enseignant',
  imports: [RouterLink, TPipe],
  template: `
    <div class="create-container">
      <div class="form-card">
        <h2>{{ "Gestion des quiz" | t }}</h2>
        @for (q of quizService.quizzes(); track q.id) {
          <div class="question-item">
            <strong>{{ q.titre }}</strong>
            <a [routerLink]="['/enseignant/creer-quiz', q.id]">{{ "Modifier" | t }}</a>
            <button class="delete-button" (click)="supprimer(q.id)">{{ "Supprimer" | t }}</button>
          </div>
        }
      </div>
      <div class="form-card">
        <h2>{{ "Résultats des étudiants" | t }}</h2>
        @for (r of resultats; track r.id) {
          <div class="question-item"><bdi>{{ r.email }}</bdi><span>{{ r.quizTitre }}</span><bdi>{{ r.score }}/{{ r.total }}</bdi></div>
        }
      </div>
    </div>`,
  styleUrl: '../creer-quiz/creer-quiz.component.scss'
})
export class EnseignantComponent {
  quizService = inject(QuizService);
  resultats: Resultat[] = JSON.parse(localStorage.getItem('quizmaster.resultats') || '[]');

  constructor() { this.quizService.charger(); }

  supprimer(id: string): void {
    if (confirm('Supprimer ce quiz ?')) this.quizService.supprimer(id);
  }
}
