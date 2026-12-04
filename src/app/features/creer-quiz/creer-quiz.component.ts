
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { Quiz, Question, Difficulte } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent {

  private quizService = inject(QuizService);
  private router = inject(Router);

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
      alert('Veuillez remplir la question et les 4 réponses.');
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
      alert('Veuillez remplir les informations et ajouter au moins une question.');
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
    alert('Quiz créé avec succès !');
    this.router.navigate(['/catalogue']);
  }
}
