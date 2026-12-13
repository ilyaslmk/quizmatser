import { TPipe } from '../../shared/pipes/t.pipe';

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../core/services/i18n.service';
import { QuizService } from '../../core/services/quiz.service';
import { Quiz, Question, Difficulte, ModeQuiz } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
  imports: [FormsModule, TPipe],
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent implements OnInit {

  protected quizService = inject(QuizService);
  private i18n = inject(I18nService);

  type: ModeQuiz = 'td';
  titre = '';
  categorie = '';
  difficulte: Difficulte = 'facile';

  readonly idModifie = signal<string | null>(null);
  readonly mesQuiz = computed(() => this.quizService.crees());

  questions = signal<Question[]>([]);

  enonce = '';
  explication = '';
  reponses = ['', '', '', ''];
  indexBonneReponse = 0;

  ngOnInit(): void {
    this.quizService.charger();
  }

  modifier(quiz: Quiz): void {
    this.idModifie.set(quiz.id);
    this.type = quiz.type ?? 'td';
    this.titre = quiz.titre;
    this.categorie = quiz.categorie;
    this.difficulte = quiz.difficulte;
    this.questions.set([...quiz.questions]);
    window.scrollTo({ top: 0 });
  }

  supprimer(quiz: Quiz): void {
    if (!confirm(this.i18n.t('creer.confirmer', { titre: quiz.titre }))) return;
    this.quizService.supprimer(quiz.id);
    if (this.idModifie() === quiz.id) this.vider();
  }

  vider(): void {
    this.idModifie.set(null);
    this.titre = this.categorie = this.enonce = this.explication = '';
    this.type = 'td';
    this.difficulte = 'facile';
    this.questions.set([]);
  }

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
      indexBonneReponse: this.indexBonneReponse,
      explication: this.explication.trim() || undefined
    };

    this.questions.update(q => [...q, question]);

    this.enonce = '';
    this.explication = '';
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
      // Le type (et donc l'identifiant TD-/EX-) ne change plus après la création
      id: this.idModifie() ?? this.quizService.genererId(this.type),
      type: this.type,
      titre: this.titre,
      categorie: this.categorie,
      difficulte: this.difficulte,
      tempsParQuestion: 30,
      questions: this.questions(),
      creeParUtilisateur: true
    };

    this.quizService.sauver(quiz);
    alert(this.i18n.t('creer.ok', { id: quiz.id }));
    this.vider();
  }
}
