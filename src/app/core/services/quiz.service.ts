
import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Quiz, Question } from '../../shared/models/quiz.model';
import { I18nService } from './i18n.service';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  private readonly _quizzes = signal<Quiz[]>([]);
  private readonly _chargement = signal<boolean>(false);
  private readonly _erreur = signal<string | null>(null);

  readonly quizzes: Signal<Quiz[]> = this._quizzes.asReadonly();
  readonly chargement: Signal<boolean> = this._chargement.asReadonly();
  readonly erreur: Signal<string | null> = this._erreur.asReadonly();

  private readonly cleStockage = 'quizmaster.quizzes';
  private readonly i18n = inject(I18nService);

  // Examen = toutes les questions de tous les quiz (toutes les catégories), renumérotées.
  readonly examen: Signal<Quiz | undefined> = computed(() => {
    const quizzes = this._quizzes();

    if (quizzes.length === 0) return undefined;

    let numero = 0;
    const questions: Question[] = quizzes.flatMap(quiz =>
      quiz.questions.map(question => ({ ...question, id: ++numero }))
    );

    return {
      id: 'examen',
      titre: this.i18n.t('exam.titre'),
      categorie: this.i18n.t('exam.categorie'),
      difficulte: 'difficile',
      tempsParQuestion: 30,
      questions,
      creeParUtilisateur: false
    };
  });

  constructor(private readonly http: HttpClient) {}

  charger(): void {
    this._chargement.set(true);
    this._erreur.set(null);

    this.http.get<Quiz[]>('/quiz.json').subscribe({
      next: (quizzesJson) => {
        const quizzesLocaux = this.lireStockage();

        this._quizzes.set([
          ...quizzesJson,
          ...quizzesLocaux
        ]);

        this._chargement.set(false);
      },
      error: () => {
        this._erreur.set('cat.erreur');
        this._chargement.set(false);
      }
    });
  }

  getParId(id: string): Quiz | undefined {
    return this._quizzes().find(quiz => quiz.id === id);
  }

  ajouter(quiz: Quiz): void {
    const nouveauxQuizzes = [...this._quizzes(), quiz];

    this._quizzes.set(nouveauxQuizzes);

    const quizzesLocaux = this.lireStockage();
    localStorage.setItem(
      this.cleStockage,
      JSON.stringify([...quizzesLocaux, quiz])
    );
  }

  genererId(): string {
    return crypto.randomUUID();
  }

  private lireStockage(): Quiz[] {
    try {
      const donnees = localStorage.getItem(this.cleStockage);
      return donnees ? JSON.parse(donnees) as Quiz[] : [];
    } catch {
      return [];
    }
  }
}
