<<<<<<< HEAD
=======
import { TPipe } from '../../core/services/i18n.service';
>>>>>>> feature/mohamed

import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  signal,
<<<<<<< HEAD
  effect
=======
  effect,
  computed
>>>>>>> feature/mohamed
} from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { QuizService } from '../../core/services/quiz.service';
import { TimerService } from '../../core/services/timer.service';
import { Resultat, Quiz } from '../../shared/models/quiz.model';
<<<<<<< HEAD
@Component({
  selector: 'app-passage-quiz',
  standalone: true,
  imports: [DecimalPipe],
=======
import { PseudoFormComponent } from '../../shared/components/pseudo-form/pseudo-form.component';
import { ClassementComponent } from '../../shared/components/classement/classement.component';
import { AuthService } from '../../core/services/auth.service';
@Component({
  selector: 'app-passage-quiz',
  standalone: true,
  imports: [TPipe, DecimalPipe, PseudoFormComponent, ClassementComponent],
>>>>>>> feature/mohamed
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
<<<<<<< HEAD
=======
  pseudo = signal('');
  private auth = inject(AuthService);
  confirmation = signal(false);

  estExam(): boolean { return this.quiz()?.type === 'exam'; }

  private cleExam(): string { return `quizmaster.exam.${this.auth.getCurrentUser()?.email}.${this.quizId()}`; }

  dejaPasse(): boolean {
    return this.estExam() && localStorage.getItem(this.cleExam()) === 'fini';
  }

  commencer(pseudo: string): void {
    const sauvegarde = this.estExam() ? localStorage.getItem(this.cleExam()) : null;
    if (sauvegarde) {
      const etat = JSON.parse(sauvegarde);
      this.indexQuestion.set(etat.index);
      this.reponses.set(etat.reponses.map((r: number | null) => r ?? undefined));
    }
    this.pseudo.set(pseudo);
  }

  precedente(): void {
    if (!this.estExam()) this.indexQuestion.update(i => Math.max(0, i - 1));
  }
  score = computed(() => this.quiz()?.questions.filter((q, i) => this.reponses()[i] === q.indexBonneReponse).length ?? 0);

  corrige(): boolean {
    return !this.estExam() && this.reponses()[this.indexQuestion()] !== undefined;
  }
>>>>>>> feature/mohamed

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

<<<<<<< HEAD
      if (!q || !q.questions[index]) return;
=======
      if (!this.pseudo() || !q || !q.questions[index]) return;
>>>>>>> feature/mohamed

      this.timerService.demarrer(
        q.tempsParQuestion || 30
      );
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
<<<<<<< HEAD
      this.router.navigate(['/catalogue']);
=======
      this.router.navigate(['/etudiant/catalogue']);
>>>>>>> feature/mohamed
      return;
    }

    this.quizId.set(id);
    this.quizService.charger();
  }

  choisirReponse(index: number): void {
<<<<<<< HEAD
=======
    if (this.estExam() && this.timerService.tempsRestant() === 0) return;
>>>>>>> feature/mohamed
    const nouvelles = [...this.reponses()];

    nouvelles[this.indexQuestion()] = index;

    this.reponses.set(nouvelles);
  }

  
questionSuivante(): void {
  const q = this.quiz();

  if (!q) return;

  this.timerService.stop();

  if (this.indexQuestion() < q.questions.length - 1) {
    this.indexQuestion.update(i => i + 1);
<<<<<<< HEAD
=======
    if (this.estExam()) localStorage.setItem(this.cleExam(), JSON.stringify({ index: this.indexQuestion(), reponses: this.reponses() }));
  } else if (this.estExam() && !this.confirmation()) {
    this.confirmation.set(true);
>>>>>>> feature/mohamed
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
<<<<<<< HEAD
      estCorrecte: choix === question.indexBonneReponse
=======
      estCorrecte: choix === question.indexBonneReponse,
      enonce: question.enonce,
      reponseChoisie: choix === null ? undefined : question.reponses[choix]?.texte,
      bonneReponse: question.reponses[question.indexBonneReponse]?.texte,
      explication: question.explication
>>>>>>> feature/mohamed
    };
  });

  const score = details.filter(d => d.estCorrecte).length;

  const resultat: Resultat = {
    id: crypto.randomUUID(),
    quizId: q.id,
    quizTitre: q.titre,
<<<<<<< HEAD
    pseudo: 'Joueur',
=======
    pseudo: this.pseudo(),
    email: this.auth.getCurrentUser()?.email,
>>>>>>> feature/mohamed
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
<<<<<<< HEAD
    JSON.stringify(historique)
  );

  this.router.navigate(['/resultats']);
=======
    JSON.stringify(historique.filter((r, i) => historique.slice(0, i).filter(x => x.email === r.email).length < 10))
  );

  const classement = JSON.parse(localStorage.getItem('quizmaster.classement') || '[]');
  classement.push({ quizId: q.id, pseudo: resultat.pseudo, score, total: resultat.total, date: resultat.date });
  localStorage.setItem('quizmaster.classement', JSON.stringify(classement));

  const tous = JSON.parse(localStorage.getItem('quizmaster.resultats') || '[]');
  localStorage.setItem('quizmaster.resultats', JSON.stringify([resultat, ...tous]));
  if (this.estExam()) localStorage.setItem(this.cleExam(), 'fini');

  this.router.navigate(['/etudiant/resultats']);
>>>>>>> feature/mohamed
}


  ngOnDestroy(): void {
    this.timerService.stop();
  }
}
