<<<<<<< HEAD

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { Quiz, Question, Difficulte } from '../../shared/models/quiz.model';
=======
import { TPipe } from '../../core/services/i18n.service';

import { Component, effect, inject, input, signal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { Quiz, Difficulte } from '../../shared/models/quiz.model';

const nonVide = (c: AbstractControl): ValidationErrors | null =>
  String(c.value).trim() ? null : { vide: true };
const minQuestions = (c: AbstractControl): ValidationErrors | null =>
  (c as FormArray).length >= 5 ? null : { minQuestions: true };
>>>>>>> feature/mohamed

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
<<<<<<< HEAD
  imports: [FormsModule],
=======
  imports: [TPipe, ReactiveFormsModule],
>>>>>>> feature/mohamed
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent {
<<<<<<< HEAD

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
=======
  private quizService = inject(QuizService);
  private router = inject(Router);
  private fb = inject(FormBuilder).nonNullable;

  form = this.fb.group({
    titre: ['', nonVide],
    categorie: ['', nonVide],
    difficulte: this.fb.control<Difficulte>('facile'),
    type: this.fb.control<'td' | 'exam'>('td'),
    tempsParQuestion: [30, [Validators.required, Validators.min(5)]],
    questions: this.fb.array(Array.from({ length: 5 }, () => this.nouvelleQuestion()), minQuestions)
  });

  id = input<string>();
  private charge = false;

  constructor() {
    this.quizService.charger();
    effect(() => {
      const q = this.quizService.quizzes().find(x => x.id === this.id());
      if (!q || this.charge) return;
      this.charge = true;
      const liste = this.form.controls.questions;
      liste.clear();
      q.questions.forEach(() => liste.push(this.nouvelleQuestion()));
      this.form.patchValue({ ...q, type: q.type ?? 'td', questions: q.questions.map(x => ({ ...x, reponses: x.reponses.map(r => r.texte) })) });
    });
  }

  nouvelleQuestion() {
    return this.fb.group({
      enonce: ['', nonVide],
      reponses: this.fb.array([1, 2, 3, 4].map(() => this.fb.control('', nonVide))),
      indexBonneReponse: [0],
      explication: ['']
    });
  }

  ajouterQuestion(): void {
    this.form.controls.questions.push(this.nouvelleQuestion());
  }

  supprimerQuestion(i: number): void {
    this.form.controls.questions.removeAt(i);
  }

  enregistrerQuiz(): void {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const quiz: Quiz = {
      ...v,
      id: this.id() ?? this.quizService.genererId(),
      creeParUtilisateur: true,
      questions: v.questions.map((q, i) => ({
        ...q,
        id: i + 1,
        reponses: q.reponses.map((texte, j) => ({ id: j + 1, texte }))
      }))
    };
    this.quizService.ajouter(quiz);
    this.router.navigate(['/enseignant/resultats']);
>>>>>>> feature/mohamed
  }
}
