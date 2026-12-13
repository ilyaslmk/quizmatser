import { TPipe } from '../../../shared/pipes/t.pipe';

import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Quiz, ModeQuiz } from '../../models/quiz.model';
import { AuthService } from '../../../core/services/auth.service';
import { ResultatsService } from '../../../core/services/resultats.service';

@Component({
  selector: 'app-carte-quiz',
  standalone: true,
  imports: [RouterLink, TPipe],
  templateUrl: './carte-quiz.component.html',
  styleUrl: './carte-quiz.component.scss'
})
export class CarteQuizComponent {
  quiz = input.required<Quiz>();
  mode = input<ModeQuiz>('td');

  private readonly auth = inject(AuthService);
  private readonly resultats = inject(ResultatsService);

  // Le professeur peut tester les examens sans limite
  private readonly tentative = computed(() => {
    const u = this.auth.utilisateur();
    return u && u.role === 'etudiant' && this.mode() === 'examen'
      ? this.resultats.tentative(u.id, this.quiz().id) : undefined;
  });
  readonly passe = computed(() => this.tentative()?.statut === 'terminee');

  readonly lien = computed(() => {
    if (this.passe()) return ['/resultats', this.tentative()!.resultatId];
    return [this.mode() === 'examen' ? '/examen' : '/quiz', this.quiz().id];
  });
}
