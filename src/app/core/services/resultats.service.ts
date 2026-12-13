import { Injectable } from '@angular/core';
import { DetailReponse, ModeQuiz, Quiz, Resultat, Tentative } from '../../shared/models/quiz.model';

const CLE_HISTORIQUE = 'quizmaster.historique';
const CLE_TENTATIVES = 'quizmaster.tentatives';

@Injectable({ providedIn: 'root' })
export class ResultatsService {

  historique(): Resultat[] {
    return this.lire<Resultat[]>(CLE_HISTORIQUE, []);
  }

  parId(id: string): Resultat | undefined {
    return this.historique().find(r => r.id === id);
  }

  /** Supprime les TD d'un utilisateur. Les résultats d'examen sont conservés. */
  supprimerTd(userId: string): void {
    this.ecrire(CLE_HISTORIQUE, this.historique().filter(r => r.mode === 'examen' || r.userId !== userId));
  }

  enregistrer(quiz: Quiz, mode: ModeQuiz, userId: string, pseudo: string,
              choix: (number | null)[], sorties = 0): Resultat {
    const details: DetailReponse[] = quiz.questions.map((q, i) => ({
      questionId: q.id,
      indexChoisi: choix[i] ?? null,
      estCorrecte: choix[i] === q.indexBonneReponse,
      enonce: q.enonce,
      reponses: q.reponses.map(r => r.texte),
      indexBonneReponse: q.indexBonneReponse,
      explication: q.explication
    }));
    const score = details.filter(d => d.estCorrecte).length;
    const resultat: Resultat = {
      id: crypto.randomUUID(), quizId: quiz.id, quizTitre: quiz.titre, userId, pseudo, mode, sorties,
      score, total: details.length, tauxReussite: (score / details.length) * 100,
      date: new Date().toISOString(), details
    };
    this.ecrire(CLE_HISTORIQUE, [resultat, ...this.historique()]);
    return resultat;
  }

  // ---- Examens : une seule tentative ----

  tentative(userId: string, quizId: string): Tentative | undefined {
    return this.lire<Record<string, Tentative>>(CLE_TENTATIVES, {})[`${userId}|${quizId}`];
  }

  sauverTentative(t: Tentative): void {
    const toutes = this.lire<Record<string, Tentative>>(CLE_TENTATIVES, {});
    toutes[`${t.userId}|${t.quiz.id}`] = t;
    this.ecrire(CLE_TENTATIVES, toutes);
  }

  /** Soumet la tentative (une seule fois) et renvoie l'identifiant du résultat. */
  soumettre(userId: string, quizId: string): string | undefined {
    const t = this.tentative(userId, quizId);
    if (!t) return undefined;
    if (t.statut === 'en_cours') {
      const r = this.enregistrer(t.quiz, 'examen', userId, t.pseudo, t.reponses, t.sorties);
      this.sauverTentative({ ...t, statut: 'terminee', resultatId: r.id });
      return r.id;
    }
    return t.resultatId;
  }

  private lire<T>(cle: string, defaut: T): T {
    try {
      const donnees = localStorage.getItem(cle);
      return donnees ? JSON.parse(donnees) as T : defaut;
    } catch {
      return defaut;
    }
  }

  private ecrire(cle: string, valeur: unknown): void {
    localStorage.setItem(cle, JSON.stringify(valeur));
  }
}
