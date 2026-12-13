
export type Difficulte = 'facile' | 'moyen' | 'difficile';

export type LangueCode = 'ar' | 'fr' | 'en';

// TD = correction après chaque réponse ; Examen = aucune correction, résultats à la fin
export type ModeQuiz = 'td' | 'examen';

export interface Reponse {
  id: number;
  texte: string;
}

export interface Question {
  id: number;
  enonce: string;
  reponses: Reponse[];
  indexBonneReponse: number;
}

export interface Quiz {
  id: string;
  titre: string;
  categorie: string;
  difficulte: Difficulte;
  tempsParQuestion: number;
  questions: Question[];
  creeParUtilisateur: boolean;
}

export interface DetailReponse {
  questionId: number;
  indexChoisi: number | null;
  estCorrecte: boolean;
}

export interface Resultat {
  id: string;
  quizId: string;
  quizTitre: string;
  pseudo: string;
  score: number;
  total: number;
  tauxReussite: number;
  date: string;
  details: DetailReponse[];
  mode?: ModeQuiz;
}

export interface EntreeClassement {
  quizId: string;
  pseudo: string;
  score: number;
  total: number;
  date: string;
}
