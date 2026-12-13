import { Routes } from '@angular/router';
import { connecte, invite, professeur } from './core/guards';

const accueil = () => import('./features/accueil/accueil.component').then(m => m.AccueilComponent);
const catalogue = () => import('./features/catalogue/catalogue.component').then(m => m.CatalogueComponent);
const connexion = () => import('./features/connexion/connexion.component').then(m => m.ConnexionComponent);
const passage = () => import('./features/passage-quiz/passage-quiz.component').then(m => m.PassageQuizComponent);
const resultats = () => import('./features/resultats/resultats.component').then(m => m.ResultatsComponent);

export const routes: Routes = [
  { path: 'connexion', canActivate: [invite], data: { espace: 'etudiant' }, loadComponent: connexion },
  { path: 'connexion/professeur', canActivate: [invite], data: { espace: 'professeur' }, loadComponent: connexion },
  {
    path: '',
    canActivateChild: [connecte],
    children: [
      { path: '', loadComponent: accueil },
      { path: 'catalogue', loadComponent: catalogue },
      { path: 'td', data: { filtre: 'td' }, loadComponent: catalogue },
      { path: 'examen', data: { filtre: 'examen' }, loadComponent: catalogue },
      { path: 'quiz/:id', data: { mode: 'td' }, loadComponent: passage },
      { path: 'examen/:id', data: { mode: 'examen' }, loadComponent: passage },
      {
        path: 'creer',
        canActivate: [professeur],
        loadComponent: () => import('./features/creer-quiz/creer-quiz.component').then(m => m.CreerQuizComponent)
      },
      { path: 'resultats/:id', loadComponent: resultats },
      {
        path: 'historique',
        loadComponent: () => import('./features/historique/historique.component').then(m => m.HistoriqueComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
