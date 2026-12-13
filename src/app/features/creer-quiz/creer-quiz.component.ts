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

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
  imports: [TPipe, ReactiveFormsModule],
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent {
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
  }
}
