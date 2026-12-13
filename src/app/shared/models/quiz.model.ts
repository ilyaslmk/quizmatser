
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
<<<<<<< HEAD
=======
  explication?: string;
>>>>>>> feature/mohamed
}

export interface Quiz {
  id: string;
  titre: string;
  categorie: string;
  difficulte: Difficulte;
  tempsParQuestion: number;
  questions: Question[];
  creeParUtilisateur: boolean;
<<<<<<< HEAD
=======
  type?: 'td' | 'exam'; // absent = td
>>>>>>> feature/mohamed
}

export interface DetailReponse {
  questionId: number;
  indexChoisi: number | null;
  estCorrecte: boolean;
<<<<<<< HEAD
=======
  enonce?: string;
  reponseChoisie?: string;
  bonneReponse?: string;
  explication?: string;
>>>>>>> feature/mohamed
}

export interface Resultat {
  id: string;
  quizId: string;
  quizTitre: string;
  pseudo: string;
<<<<<<< HEAD
=======
  email?: string;
>>>>>>> feature/mohamed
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
