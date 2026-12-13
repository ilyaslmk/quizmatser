import { TPipe } from '../../shared/pipes/t.pipe';

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { I18nService } from '../../core/services/i18n.service';
import { QuizService } from '../../core/services/quiz.service';
import { Quiz, Question, Difficulte } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
  imports: [FormsModule, TPipe],
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent {

  private quizService = inject(QuizService);
  private router = inject(Router);
  private i18n = inject(I18nService);

  titre = '';
  categorie = '';
  difficulte: Difficulte = 'facile';
  tempsParQuestion = 30;

  questions = signal<Question[]>([]);

  enonce = '';
  reponses = ['', '', '', ''];
  indexBonneReponse = 0;

  ajouterQuestion(): void {
    if (!this.enonce.trim() || this.reponses.some(r => !r.trim())) {
      alert(this.i18n.t('creer.err_question'));
      return;
    }

    const question: Question = {
      id: Date.now(),
      enonce: this.enonce,
      reponses: this.reponses.map((texte, index) => ({
        id: index + 1,
        texte
      })),
      indexBonneReponse: this.indexBonneReponse
    };

    this.questions.update(q => [...q, question]);

    this.enonce = '';
    this.reponses = ['', '', '', ''];
    this.indexBonneReponse = 0;
  }

  supprimerQuestion(index: number): void {
    this.questions.update(q => q.filter((_, i) => i !== index));
  }

  enregistrerQuiz(): void {
    if (!this.titre.trim() || !this.categorie.trim() || this.questions().length === 0) {
      alert(this.i18n.t('creer.err_infos'));
      return;
    }

    const quiz: Quiz = {
      id: this.quizService.genererId(),
      titre: this.titre,
      categorie: this.categorie,
      difficulte: this.difficulte,
      tempsParQuestion: this.tempsParQuestion,
      questions: this.questions(),
      creeParUtilisateur: true
    };

    this.quizService.ajouter(quiz);
    alert(this.i18n.t('creer.ok'));
    this.router.navigate(['/catalogue']);
  }
}
