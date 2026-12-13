export type Role = 'professeur' | 'etudiant';

export interface Utilisateur {
  id: string;
  role: Role;
  nom: string;
  email: string;
  apogee?: string;      // étudiants
  motDePasse?: string;  // professeurs
}
