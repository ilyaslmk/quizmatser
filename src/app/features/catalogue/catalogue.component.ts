<<<<<<< HEAD
=======
import { TPipe } from '../../core/services/i18n.service';
>>>>>>> feature/mohamed

import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { QuizService } from '../../core/services/quiz.service';
import { CarteQuizComponent } from '../../shared/components/carte-quiz/carte-quiz.component';

@Component({
  selector: 'app-catalogue',
  standalone: true,
<<<<<<< HEAD
  imports: [CarteQuizComponent],
=======
  imports: [TPipe, CarteQuizComponent],
>>>>>>> feature/mohamed
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent implements OnInit {

  protected readonly quizService = inject(QuizService);

  readonly categorieSelectionnee = signal('');
  readonly difficulteSelectionnee = signal('');
<<<<<<< HEAD
=======
  readonly typeSelectionne = signal('');
>>>>>>> feature/mohamed

  readonly categories = computed(() => {
    const categories = this.quizService.quizzes()
      .map(quiz => quiz.categorie);

    return [...new Set(categories)];
  });

  readonly quizzesFiltres = computed(() => {
    return this.quizService.quizzes().filter(quiz => {

      const correspondCategorie =
        !this.categorieSelectionnee() ||
        quiz.categorie === this.categorieSelectionnee();

      const correspondDifficulte =
        !this.difficulteSelectionnee() ||
        quiz.difficulte === this.difficulteSelectionnee();

<<<<<<< HEAD
      return correspondCategorie && correspondDifficulte;
=======
      return correspondCategorie && correspondDifficulte &&
        (!this.typeSelectionne() || (quiz.type ?? 'td') === this.typeSelectionne());
>>>>>>> feature/mohamed
    });
  });

  ngOnInit(): void {
    this.quizService.charger();
  }

  changerCategorie(event: Event): void {
    const valeur = (event.target as HTMLSelectElement).value;
    this.categorieSelectionnee.set(valeur);
  }

  changerDifficulte(event: Event): void {
    const valeur = (event.target as HTMLSelectElement).value;
    this.difficulteSelectionnee.set(valeur);
  }

  reinitialiserFiltres(): void {
    this.categorieSelectionnee.set('');
    this.difficulteSelectionnee.set('');
<<<<<<< HEAD
=======
    this.typeSelectionne.set('');
>>>>>>> feature/mohamed
  }
}
