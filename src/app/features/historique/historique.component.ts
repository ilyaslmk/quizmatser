<<<<<<< HEAD
=======
import { TPipe } from '../../core/services/i18n.service';
>>>>>>> feature/mohamed
import { Component, OnInit, signal, computed } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';import { RouterLink } from '@angular/router';
import { Resultat } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-historique',
  standalone: true,
<<<<<<< HEAD
  imports: [DatePipe, DecimalPipe, RouterLink],  templateUrl: './historique.component.html',
=======
  imports: [TPipe, DatePipe, DecimalPipe, RouterLink],  templateUrl: './historique.component.html',
>>>>>>> feature/mohamed
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent implements OnInit {

  historique = signal<Resultat[]>([]);
<<<<<<< HEAD
=======
  private email = JSON.parse(localStorage.getItem('quizmaster.user') || 'null')?.email as string | undefined;
>>>>>>> feature/mohamed

  totalBonnesReponses = computed(() =>
  this.historique().reduce((total, resultat) => total + resultat.score, 0)
);

  ngOnInit(): void {
    const donnees = localStorage.getItem('quizmaster.historique');

    if (donnees) {
      try {
<<<<<<< HEAD
        this.historique.set(JSON.parse(donnees));
=======
        this.historique.set((JSON.parse(donnees) as Resultat[]).filter(r => r.email === this.email).slice(0, 10));
>>>>>>> feature/mohamed
      } catch {
        this.historique.set([]);
      }
    }
  }

  supprimerHistorique(): void {
<<<<<<< HEAD
    localStorage.removeItem('quizmaster.historique');
=======
    const autres = (JSON.parse(localStorage.getItem('quizmaster.historique') || '[]') as Resultat[]).filter(r => r.email !== this.email);
    localStorage.setItem('quizmaster.historique', JSON.stringify(autres));
>>>>>>> feature/mohamed
    this.historique.set([]);
  }
}