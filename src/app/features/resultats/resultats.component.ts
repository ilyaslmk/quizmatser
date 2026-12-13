import { TPipe } from '../../shared/pipes/t.pipe';

import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { Resultat } from '../../shared/models/quiz.model';
import { CompteurDirective } from '../../shared/directives/compteur.directive';
@Component({
  selector: 'app-resultats',
  standalone: true,
  imports: [TPipe, CompteurDirective],
  templateUrl: './resultats.component.html',
  styleUrl: './resultats.component.scss'
})
export class ResultatsComponent implements OnInit {

  private router = inject(Router);

  resultat = signal<Resultat | null>(null);

  ngOnInit(): void {
    const donnees = localStorage.getItem(
      'quizmaster.resultat-courant'
    );

    if (donnees) {
      try {
        this.resultat.set(JSON.parse(donnees) as Resultat);
      } catch {
        this.resultat.set(null);
      }
    }
  }

  rejouer(): void {
    const resultat = this.resultat();

    if (resultat) {
      if (resultat.mode === 'examen') {
        this.router.navigate(['/examen']);
      } else {
        this.router.navigate(['/quiz', resultat.quizId]);
      }
    }
  }

  retourCatalogue(): void {
    this.router.navigate(['/catalogue']);
  }
  nombreCorrectes(r: Resultat): number {
  return r.details.filter(d => d.estCorrecte).length;
}

nombreIncorrectes(r: Resultat): number {
  return r.total - this.nombreCorrectes(r);
}
}
