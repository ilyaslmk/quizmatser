import { TPipe } from '../../shared/pipes/t.pipe';

import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal,
  computed,
  effect,
  untracked
} from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { QuizService } from '../../core/services/quiz.service';
import { TimerService } from '../../core/services/timer.service';
import { Resultat, Quiz, ModeQuiz } from '../../shared/models/quiz.model';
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

  // 'td' (correction après chaque réponse) ou 'examen' (pas de correction)
  mode = signal<ModeQuiz>(this.route.snapshot.data['mode'] === 'examen' ? 'examen' : 'td');
  estExamen = computed(() => this.mode() === 'examen');

  quiz = signal<Quiz | undefined>(undefined);
  quizId = signal<string | null>(null);

  indexQuestion = signal(0);
  reponses = signal<number[]>([]);

  pseudo = signal(localStorage.getItem('quizmaster.pseudo') ?? '');
  commence = signal(false);
  valide = signal(false);

  // En examen, on ne verrouille jamais : pas de correction, on peut changer de réponse
  verrouille = computed(
    () => !this.estExamen() && (this.valide() || this.timerService.tempsRestant() === 0)
  );

  // Bouton « Suivant » : TD = après avoir répondu ; examen = toujours possible
  peutContinuer = computed(() => this.estExamen() || this.verrouille());

  constructor() {

    // Charger le quiz
    effect(() => {
      const id = this.quizId();
      const quizzes = this.quizService.quizzes();
      const examen = this.quizService.examen();

      if (this.estExamen()) {
        // L'examen est construit une seule fois (évite de relancer le chrono si la langue change)
        if (examen && !untracked(() => this.quiz())) {
          this.quiz.set(examen);
        }
        return;
      }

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

      untracked(() => this.timerService.demarrer(
        q.tempsParQuestion || 30
      ));
    });

    // Examen : quand le temps est écoulé, on passe automatiquement à la question suivante
    effect(() => {
      const temps = this.timerService.tempsRestant();

      if (temps === 0) {
        untracked(() => {
          if (this.estExamen() && this.commence()) {
            this.questionSuivante();
          }
        });
      }
    });
  }

  ngOnInit(): void {
    if (!this.estExamen()) {
      const id = this.route.snapshot.paramMap.get('id');

      if (!id) {
        this.router.navigate(['/catalogue']);
        return;
      }

      this.quizId.set(id);
    }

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

    // TD : on valide tout de suite et on affiche la correction.
    // Examen : on enregistre juste le choix (modifiable), sans correction.
    if (!this.estExamen()) {
      this.valide.set(true);
      this.timerService.stop();
    }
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
    details: details,
    mode: this.mode()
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
