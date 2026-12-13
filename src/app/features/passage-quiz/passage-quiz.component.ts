import { TPipe } from '../../shared/pipes/t.pipe';

import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal,
  computed,
  effect
} from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { QuizService } from '../../core/services/quiz.service';
import { TimerService } from '../../core/services/timer.service';
import { Resultat, Quiz } from '../../shared/models/quiz.model';
@Component({
  selector: 'app-passage-quiz',
  standalone: true,
  imports: [DecimalPipe, FormsModule, TPipe],
  templateUrl: './passage-quiz.component.html',
  styleUrl: './passage-quiz.component.scss'
})
export class PassageQuizComponent implements OnInit, OnDestroy {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private quizService = inject(QuizService);

  timerService = inject(TimerService);

  quiz = signal<Quiz | undefined>(undefined);
  quizId = signal<string | null>(null);

  indexQuestion = signal(0);
  reponses = signal<number[]>([]);

  pseudo = signal(localStorage.getItem('quizmaster.pseudo') ?? '');
  commence = signal(false);
  valide = signal(false);

  verrouille = computed(
    () => this.valide() || this.timerService.tempsRestant() === 0
  );

  constructor() {

    // Charger le quiz
    effect(() => {
      const id = this.quizId();
      const quizzes = this.quizService.quizzes();

      if (!id) return;

      const trouve = quizzes.find(q => q.id === id);

      if (trouve) {
        this.quiz.set(trouve);
      }
    });

    // Démarrer le chronomètre pour chaque question
    effect(() => {
      const q = this.quiz();
      const index = this.indexQuestion();

      if (!this.commence() || !q || !q.questions[index]) return;

      this.timerService.demarrer(
        q.tempsParQuestion || 30
      );
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/catalogue']);
      return;
    }

    this.quizId.set(id);
    this.quizService.charger();
  }

  demarrerQuiz(): void {
    const nom = this.pseudo().trim();

    if (!nom) return;

    localStorage.setItem('quizmaster.pseudo', nom);
    this.commence.set(true);
  }

  choisirReponse(index: number): void {
    if (this.verrouille()) return;

    const nouvelles = [...this.reponses()];

    nouvelles[this.indexQuestion()] = index;

    this.reponses.set(nouvelles);

    this.valide.set(true);
    this.timerService.stop();
  }

  
questionSuivante(): void {
  const q = this.quiz();

  if (!q) return;

  this.timerService.stop();
  this.valide.set(false);

  if (this.indexQuestion() < q.questions.length - 1) {
    this.indexQuestion.update(i => i + 1);
  } else {
    this.terminerQuiz();
  }
}

terminerQuiz(): void {
  const q = this.quiz();

  if (!q) return;

  const details = q.questions.map((question, index) => {
    const choix = this.reponses()[index] ?? null;

    return {
      questionId: question.id,
      indexChoisi: choix,
      estCorrecte: choix === question.indexBonneReponse
    };
  });

  const score = details.filter(d => d.estCorrecte).length;

  const resultat: Resultat = {
    id: crypto.randomUUID(),
    quizId: q.id,
    quizTitre: q.titre,
    pseudo: this.pseudo().trim() || 'Joueur',
    score: score,
    total: q.questions.length,
    tauxReussite: (score / q.questions.length) * 100,
    date: new Date().toISOString(),
    details: details
  };

  // Sauvegarder le résultat courant
  localStorage.setItem(
    'quizmaster.resultat-courant',
    JSON.stringify(resultat)
  );

  // Ajouter le résultat à l'historique
  const historique = JSON.parse(
    localStorage.getItem('quizmaster.historique') || '[]'
  ) as Resultat[];

  historique.unshift(resultat);

  localStorage.setItem(
    'quizmaster.historique',
    JSON.stringify(historique)
  );

  this.router.navigate(['/resultats']);
}


  ngOnDestroy(): void {
    this.timerService.stop();
  }
}
