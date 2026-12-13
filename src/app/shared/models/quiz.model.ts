
export type Difficulte = 'facile' | 'moyen' | 'difficile';

export type LangueCode = 'ar' | 'fr' | 'en';

// TD = libre, correction après chaque réponse ; Examen = tentative unique, correction à la fin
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
  explication?: string;
}

export interface Quiz {
  id: string;
  titre: string;
  categorie: string;
  difficulte: Difficulte;
  tempsParQuestion: number;
  questions: Question[];
  creeParUtilisateur: boolean;
  type?: ModeQuiz; // absent = 'td' (anciens quiz)
}

export interface DetailReponse {
  questionId: number;
  indexChoisi: number | null;
  estCorrecte: boolean;
  // Copie de la question : la correction reste lisible même si le quiz change ensuite
  enonce: string;
  reponses: string[];
  indexBonneReponse: number;
  explication?: string;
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
  userId?: string;
  sorties?: number; // nombre de sorties de la fenêtre pendant l'examen
}

export interface Tentative {
  userId: string;
  quiz: Quiz;
  pseudo: string;
  statut: 'en_cours' | 'terminee';
  reponses: (number | null)[];
  sorties: number;
  resultatId?: string;
}

export interface EntreeClassement {
  quizId: string;
  pseudo: string;
  score: number;
  total: number;
  date: string;
}
