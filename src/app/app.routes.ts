<<<<<<< HEAD

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/accueil/accueil.component')
        .then(m => m.AccueilComponent)
  },
  {
    path: 'catalogue',
    loadComponent: () =>
      import('./features/catalogue/catalogue.component')
        .then(m => m.CatalogueComponent)
  },
  {
    path: 'creer',
    loadComponent: () =>
      import('./features/creer-quiz/creer-quiz.component')
        .then(m => m.CreerQuizComponent)
  },
  {
    path: 'quiz/:id',
    loadComponent: () =>
      import('./features/passage-quiz/passage-quiz.component')
        .then(m => m.PassageQuizComponent)
  },
  {
    path: 'resultats',
    loadComponent: () =>
      import('./features/resultats/resultats.component')
        .then(m => m.ResultatsComponent)
  },
  {
    path: 'historique',
    loadComponent: () =>
      import('./features/historique/historique.component')
        .then(m => m.HistoriqueComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
=======
import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/accueil/accueil.component').then(m => m.AccueilComponent) },
  { path: 'login', loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent) },
  {
    path: 'etudiant',
    canActivate: [roleGuard],
    data: { role: 'etudiant' },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'catalogue' },
      { path: 'catalogue', loadComponent: () => import('./features/catalogue/catalogue.component').then(m => m.CatalogueComponent) },
      { path: 'passage-quiz/:id', loadComponent: () => import('./features/passage-quiz/passage-quiz.component').then(m => m.PassageQuizComponent) },
      { path: 'historique', loadComponent: () => import('./features/historique/historique.component').then(m => m.HistoriqueComponent) },
      { path: 'resultats', loadComponent: () => import('./features/resultats/resultats.component').then(m => m.ResultatsComponent) },
    ]
  },
  {
    path: 'enseignant',
    canActivate: [roleGuard],
    data: { role: 'enseignant' },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'resultats' },
      { path: 'resultats', loadComponent: () => import('./features/enseignant/enseignant.component').then(m => m.EnseignantComponent) },
      { path: 'creer-quiz', loadComponent: () => import('./features/creer-quiz/creer-quiz.component').then(m => m.CreerQuizComponent) },
      { path: 'creer-quiz/:id', loadComponent: () => import('./features/creer-quiz/creer-quiz.component').then(m => m.CreerQuizComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
>>>>>>> feature/mohamed
];
