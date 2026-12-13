<<<<<<< HEAD
=======
import { TPipe } from '../../core/services/i18n.service';
>>>>>>> feature/mohamed

import { Component, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { Resultat } from '../../shared/models/quiz.model';
@Component({
  selector: 'app-resultats',
  standalone: true,
<<<<<<< HEAD
  imports: [DecimalPipe],
=======
  imports: [TPipe, DecimalPipe],
>>>>>>> feature/mohamed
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
<<<<<<< HEAD
      this.router.navigate(['/quiz', resultat.quizId]);
=======
      this.router.navigate(['/etudiant/passage-quiz', resultat.quizId]);
>>>>>>> feature/mohamed
    }
  }

  retourCatalogue(): void {
<<<<<<< HEAD
    this.router.navigate(['/catalogue']);
=======
    this.router.navigate(['/etudiant/catalogue']);
>>>>>>> feature/mohamed
  }
  nombreCorrectes(r: Resultat): number {
  return r.details.filter(d => d.estCorrecte).length;
}

nombreIncorrectes(r: Resultat): number {
  return r.total - this.nombreCorrectes(r);
}
}
