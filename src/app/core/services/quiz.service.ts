
import { Injectable, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Quiz } from '../../shared/models/quiz.model';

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

  constructor(private readonly http: HttpClient) {}

  charger(): void {
<<<<<<< HEAD
    this._chargement.set(true);
    this._erreur.set(null);

this.http.get<Quiz[]>('/assets/quiz.json').subscribe({
  next: (quizzesJson) => {
    const quizzesLocaux = this.lireStockage();

    const tousLesQuizzes = new Map<string, Quiz>();

    quizzesJson.forEach(quiz => {
      tousLesQuizzes.set(quiz.id, quiz);
    });

    quizzesLocaux.forEach(quiz => {
      tousLesQuizzes.set(quiz.id, quiz);
    });

    this._quizzes.set(Array.from(tousLesQuizzes.values()));
    this._chargement.set(false);
  },
  error: () => {
    const quizzesLocaux = this.lireStockage();
    this._quizzes.set(quizzesLocaux);
    this._erreur.set('Impossible de charger les quiz.');
    this._chargement.set(false);
  }
});

=======
    this._erreur.set(null);
    if (localStorage.getItem('quizmaster.init')) {
      this._quizzes.set(this.lireStockage());
      return;
    }
    this._chargement.set(true);
    this.http.get<Quiz[]>('/assets/quiz.json').subscribe({
      next: json => {
        const tous = new Map([...json, ...this.lireStockage()].map(q => [q.id, q]));
        const supprimes: string[] = JSON.parse(localStorage.getItem('quizmaster.supprimes') || '[]');
        supprimes.forEach(id => tous.delete(id));
        localStorage.setItem(this.cleStockage, JSON.stringify([...tous.values()]));
        localStorage.setItem('quizmaster.init', '1');
        this._quizzes.set([...tous.values()]);
        this._chargement.set(false);
      },
      error: () => {
        this._quizzes.set(this.lireStockage());
        this._erreur.set('Impossible de charger les quiz.');
        this._chargement.set(false);
      }
    });
>>>>>>> feature/mohamed
  }

  getParId(id: string): Quiz | undefined {
    return this._quizzes().find(quiz => quiz.id === id);
  }

  ajouter(quiz: Quiz): void {
    const quizzesActuels = this._quizzes();

    const nouveauxQuizzes = [
      ...quizzesActuels.filter(q => q.id !== quiz.id),
      quiz
    ];

    this._quizzes.set(nouveauxQuizzes);

    const quizzesLocaux = this.lireStockage();

    const stockageMisAJour = [
      ...quizzesLocaux.filter(q => q.id !== quiz.id),
      quiz
    ];

    localStorage.setItem(
      this.cleStockage,
      JSON.stringify(stockageMisAJour)
    );
  }

<<<<<<< HEAD
=======
  supprimer(id: string): void {
    localStorage.setItem(this.cleStockage, JSON.stringify(this.lireStockage().filter(q => q.id !== id)));
    this._quizzes.update(l => l.filter(q => q.id !== id));
  }

>>>>>>> feature/mohamed
  genererId(): string {
    return crypto.randomUUID();
  }

  private lireStockage(): Quiz[] {
    try {
      const donnees = localStorage.getItem(this.cleStockage);

      if (!donnees) return [];

      const quizzes = JSON.parse(donnees);

      return Array.isArray(quizzes) ? quizzes : [];

    } catch {
      return [];
    }
  }
}
