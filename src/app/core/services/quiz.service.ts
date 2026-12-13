
import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Quiz, Question, ModeQuiz } from '../../shared/models/quiz.model';
import { I18nService } from './i18n.service';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  private readonly _integres = signal<Quiz[]>([]);  // quiz.json
  private readonly _crees = signal<Quiz[]>([]);     // créés par le professeur
  private readonly _chargement = signal<boolean>(false);
  private readonly _erreur = signal<string | null>(null);
  private readonly _charge = signal<boolean>(false);

  readonly chargement: Signal<boolean> = this._chargement.asReadonly();
  readonly erreur: Signal<string | null> = this._erreur.asReadonly();
  readonly charge: Signal<boolean> = this._charge.asReadonly();
  readonly crees: Signal<Quiz[]> = this._crees.asReadonly();

  private readonly cleStockage = 'quizmaster.quizzes';
  private readonly i18n = inject(I18nService);

  readonly tds: Signal<Quiz[]> = computed(() =>
    [...this._integres(), ...this._crees()].filter(q => q.type !== 'examen'));

  // Examen final = questions des quiz intégrés (contenu stable), puis examens du professeur
  readonly examens: Signal<Quiz[]> = computed(() => {
    const crees = this._crees().filter(q => q.type === 'examen');
    const integres = this._integres();
    if (integres.length === 0) return crees;

    let numero = 0;
    const questions: Question[] = integres.flatMap(quiz =>
      quiz.questions.map(question => ({ ...question, id: ++numero }))
    );

    return [{
      id: 'EX-FINAL',
      titre: this.i18n.t('exam.titre'),
      categorie: this.i18n.t('exam.categorie'),
      difficulte: 'difficile',
      tempsParQuestion: 30,
      questions,
      creeParUtilisateur: false,
      type: 'examen'
    }, ...crees];
  });

  constructor(private readonly http: HttpClient) {}

  charger(): void {
    this._chargement.set(true);
    this._erreur.set(null);
    this._crees.set(this.lireStockage());

    this.http.get<Quiz[]>('/quiz.json').subscribe({
      next: (quizzesJson) => {
        this._integres.set(quizzesJson);
        this._chargement.set(false);
        this._charge.set(true);
      },
      error: () => {
        this._erreur.set('cat.erreur');
        this._chargement.set(false);
        this._charge.set(true);
      }
    });
  }

  getParId(id: string, type: ModeQuiz): Quiz | undefined {
    return (type === 'examen' ? this.examens() : this.tds()).find(quiz => quiz.id === id);
  }

  /** Ajoute le quiz, ou le remplace si son identifiant existe déjà. */
  sauver(quiz: Quiz): void {
    const liste = this.lireStockage();
    const i = liste.findIndex(q => q.id === quiz.id);
    if (i >= 0) liste[i] = quiz; else liste.push(quiz);
    this.persister(liste);
  }

  supprimer(id: string): void {
    this.persister(this.lireStockage().filter(q => q.id !== id));
  }

  genererId(type: ModeQuiz): string {
    const prefixe = type === 'examen' ? 'EX' : 'TD';
    let id: string;
    do {
      id = `${prefixe}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    } while (this.lireStockage().some(q => q.id === id));
    return id;
  }

  private persister(liste: Quiz[]): void {
    localStorage.setItem(this.cleStockage, JSON.stringify(liste));
    this._crees.set(liste);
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
