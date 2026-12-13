import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../../shared/models/user.model';

// ⚠️ Authentification côté navigateur (localStorage) : adaptée à un projet pédagogique,
// pas à une vraie mise en production (il faudrait un serveur).

/** Domaines acceptés pour l'email professionnel : à adapter ici si besoin. */
export const DOMAINES_PRO = ['etu.uae.ac.ma', 'uae.ac.ma'];

const COMPTES_PAR_DEFAUT: Utilisateur[] = [
  { id: 'prof-yassin', role: 'professeur', nom: 'Prof. Yassin', email: 'yassin@uae.ac.ma', motDePasse: 'prof2026' },
  { id: 'etu-mohamed', role: 'etudiant', nom: 'Mohamed', email: 'mohamed@etu.uae.ac.ma', apogee: '24000001' },
  { id: 'etu-ilyas', role: 'etudiant', nom: 'Ilyas', email: 'ilyas@etu.uae.ac.ma', apogee: '24000002' }
];

const CLE_COMPTES = 'quizmaster.comptes';
const CLE_SESSION = 'quizmaster.session';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estProfesseur = computed(() => this._utilisateur()?.role === 'professeur');

  constructor() {
    const comptes = this.comptes();
    const manquants = COMPTES_PAR_DEFAUT.filter(d => !comptes.some(c => c.id === d.id));
    if (manquants.length) this.enregistrer([...manquants, ...comptes]);
    this.restaurerSession();
    // Connexion / déconnexion faite dans un autre onglet
    window.addEventListener('storage', e => { if (e.key === CLE_SESSION) this.restaurerSession(); });
  }

  /** Chaque méthode renvoie null si tout va bien, sinon la clé i18n de l'erreur. */
  connecterEtudiant(email: string, apogee: string): string | null {
    const compte = this.comptes().find(c =>
      c.role === 'etudiant' && c.email === this.normaliser(email) && c.apogee === apogee.trim());
    if (!compte) return 'auth.err_identifiants';
    this.ouvrirSession(compte);
    return null;
  }

  connecterProfesseur(email: string, motDePasse: string): string | null {
    const compte = this.comptes().find(c =>
      c.role === 'professeur' && c.email === this.normaliser(email) && c.motDePasse === motDePasse);
    if (!compte) return 'auth.err_identifiants';
    this.ouvrirSession(compte);
    return null;
  }

  inscrireEtudiant(nom: string, email: string, apogee: string): string | null {
    const mail = this.normaliser(email);
    const code = apogee.trim();
    const [local, domaine] = mail.split('@');

    if (nom.trim().length < 2) return 'auth.err_nom';
    if (!local || !/^[a-z0-9._-]+$/.test(local) || !DOMAINES_PRO.includes(domaine)) return 'auth.err_email';
    // Année 2026-2027 : aucun préfixe imposé, seulement un numéro composé de chiffres
    if (!/^\d{6,10}$/.test(code)) return 'auth.err_apogee';

    const comptes = this.comptes();
    if (comptes.some(c => c.email === mail)) return 'auth.err_email_pris';
    if (comptes.some(c => c.apogee === code)) return 'auth.err_apogee_pris';

    const compte: Utilisateur = { id: crypto.randomUUID(), role: 'etudiant', nom: nom.trim(), email: mail, apogee: code };
    this.enregistrer([...comptes, compte]);
    this.ouvrirSession(compte);
    return null;
  }

  deconnecter(): void {
    localStorage.removeItem(CLE_SESSION);
    this._utilisateur.set(null);
  }

  private normaliser(email: string): string {
    return email.trim().toLowerCase();
  }

  private ouvrirSession(compte: Utilisateur): void {
    localStorage.setItem(CLE_SESSION, compte.id);
    this._utilisateur.set(compte);
  }

  private restaurerSession(): void {
    const id = localStorage.getItem(CLE_SESSION);
    this._utilisateur.set(this.comptes().find(c => c.id === id) ?? null);
  }

  private comptes(): Utilisateur[] {
    try {
      return JSON.parse(localStorage.getItem(CLE_COMPTES) || '[]');
    } catch {
      return [];
    }
  }

  private enregistrer(comptes: Utilisateur[]): void {
    localStorage.setItem(CLE_COMPTES, JSON.stringify(comptes));
  }
}
