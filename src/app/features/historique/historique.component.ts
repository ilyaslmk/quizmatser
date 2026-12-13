import { TPipe } from '../../shared/pipes/t.pipe';
import { Component, OnInit, signal, computed } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';import { RouterLink } from '@angular/router';
import { Resultat } from '../../shared/models/quiz.model';
import { CompteurDirective } from '../../shared/directives/compteur.directive';

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [DatePipe, DecimalPipe, RouterLink, TPipe, CompteurDirective],  templateUrl: './historique.component.html',
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent implements OnInit {

  historique = signal<Resultat[]>([]);

  totalBonnesReponses = computed(() =>
  this.historique().reduce((total, resultat) => total + resultat.score, 0)
);

  ngOnInit(): void {
    const donnees = localStorage.getItem('quizmaster.historique');

    if (donnees) {
      try {
        this.historique.set(JSON.parse(donnees));
      } catch {
        this.historique.set([]);
      }
    }
  }

  supprimerHistorique(): void {
    localStorage.removeItem('quizmaster.historique');
    this.historique.set([]);
  }
}