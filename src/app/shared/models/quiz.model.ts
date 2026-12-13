
export type Difficulte = 'facile' | 'moyen' | 'difficile';

export type LangueCode = 'ar' | 'fr' | 'en';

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
  type?: 'td' | 'exam'; // absent = td
}

export interface DetailReponse {
  questionId: number;
  indexChoisi: number | null;
  estCorrecte: boolean;
  enonce?: string;
  reponseChoisie?: string;
  bonneReponse?: string;
  explication?: string;
}

export interface Resultat {
  id: string;
  quizId: string;
  quizTitre: string;
  pseudo: string;
  email?: string;
  score: number;
  total: number;
  tauxReussite: number;
  date: string;
  details: DetailReponse[];
}

export interface EntreeClassement {
  quizId: string;
  pseudo: string;
  score: number;
  total: number;
  date: string;
}
