export type Role = 'etudiant' | 'enseignant';

export interface User {
  id: number;
  nom: string;
  email: string;
  password?: string;
  role: Role;
}
