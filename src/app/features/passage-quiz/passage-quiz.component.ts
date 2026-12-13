import { Component, HostListener, OnDestroy, OnInit, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { FocusService } from '../../core/services/focus.service';
import { QuizService } from '../../core/services/quiz.service';
import { ResultatsService } from '../../core/services/resultats.service';
import { TimerService } from '../../core/services/timer.service';
import { ModeQuiz, Quiz, Tentative } from '../../shared/models/quiz.model';
import { TPipe } from '../../shared/pipes/t.pipe';

const SECONDES_PAR_QUESTION = 30;

@Component({
  selector: 'app-passage-quiz',
  standalone: true,
  imports: [DecimalPipe, RouterLink, TPipe],
  templateUrl: './passage-quiz.component.html',
  styleUrl: './passage-quiz.component.scss'
})
export class PassageQuizComponent implements OnInit, OnDestroy {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly focus = inject(FocusService);
  private readonly quizService = inject(QuizService);
  private readonly resultats = inject(ResultatsService);
  protected readonly timerService = inject(TimerService);

  private readonly mode: ModeQuiz = this.route.snapshot.data['mode'];
  private readonly quizId = this.route.snapshot.paramMap.get('id')!;
  // Figé à l'ouverture : un changement de compte dans un autre onglet n'a pas d'effet ici
  private readonly utilisateur = this.auth.utilisateur()!;
  private readonly tentativeUnique = this.mode === 'examen' && this.utilisateur.role === 'etudiant';

  readonly estExamen = this.mode === 'examen';
  readonly quiz = signal<Quiz | undefined>(undefined);
  readonly introuvable = computed(() => !this.quiz() && this.quizService.charge());

  readonly indexQuestion = signal(0);
  readonly reponses = signal<(number | null)[]>([]);
  readonly commence = signal(false);
  readonly sorties = signal(0);

  readonly question = computed(() => this.quiz()?.questions[this.indexQuestion()]);
  readonly choix = computed(() => this.reponses()[this.indexQuestion()] ?? null);
  // TD : la correction apparaît et la réponse se verrouille dès qu'on a choisi
  readonly corrige = computed(() => !this.estExamen && this.choix() !== null);
  readonly derniere = computed(() => this.indexQuestion() === (this.quiz()?.questions.length ?? 0) - 1);

  readonly bonneReponse = computed(() => {
    const q = this.question();
    return q ? q.reponses[q.indexBonneReponse].texte : '';
  });

  private termine = false;
  private dehors = false;

  constructor() {
    effect(() => {
      if (!this.quizService.charge()) return;
      const trouve = this.quizService.getParId(this.quizId, this.mode);
      // Une fois le quiz chargé on ne le remplace plus
      if (trouve && !untracked(this.quiz)) this.quiz.set(trouve);
    });
  }

  ngOnInit(): void {
    // Tentative déjà ouverte (page rechargée…) ou terminée : on soumet et on montre le résultat
    if (this.tentativeUnique && this.resultats.tentative(this.utilisateur.id, this.quizId)) {
      this.allerAuResultat(this.resultats.soumettre(this.utilisateur.id, this.quizId));
      return;
    }
    this.quizService.charger();
  }

  demarrer(): void {
    if (this.tentativeUnique && this.resultats.tentative(this.utilisateur.id, this.quizId)) {
      this.allerAuResultat(this.resultats.soumettre(this.utilisateur.id, this.quizId));
      return;
    }
    this.commence.set(true);
    this.focus.actif.set(true);
    this.sauverTentative();
    this.lancerChrono();
  }

  choisirReponse(index: number): void {
    if (this.corrige() || this.termine) return;
    const nouvelles = [...this.reponses()];
    nouvelles[this.indexQuestion()] = index;
    this.reponses.set(nouvelles);
    this.sauverTentative();
  }

  precedente(): void {
    if (!this.estExamen && this.indexQuestion() > 0) this.indexQuestion.update(i => i - 1);
  }

  suivante(): void {
    if (this.termine) return;
    if (this.derniere()) {
      this.terminer();
      return;
    }
    this.indexQuestion.update(i => i + 1);
    this.sauverTentative();
    this.lancerChrono();
  }

  // ---- Anti-triche (examen) : une sortie = une question passée ----

  @HostListener('window:blur')
  @HostListener('document:visibilitychange')
  quitterFenetre(): void {
    if (!this.estExamen || !this.commence() || this.termine || this.dehors) return;
    if (document.visibilityState === 'visible' && document.hasFocus()) return;
    this.dehors = true; // blur + visibilitychange = une seule pénalité
    this.sorties.update(n => n + 1);
    this.suivante();
  }

  @HostListener('window:focus')
  revenir(): void {
    this.dehors = false;
  }

  // Fermeture ou rechargement pendant l'examen : la tentative est soumise en l'état
  @HostListener('window:pagehide')
  pageFermee(): void {
    if (this.tentativeUnique && this.commence() && !this.termine) {
      this.termine = true;
      this.resultats.soumettre(this.utilisateur.id, this.quizId);
    }
  }

  ngOnDestroy(): void {
    this.pageFermee(); // bouton « retour » du navigateur, déconnexion…
    this.timerService.stop();
    this.focus.actif.set(false);
  }

  private lancerChrono(): void {
    if (this.estExamen) {
      this.timerService.demarrer(SECONDES_PAR_QUESTION, () => this.suivante());
    }
  }

  private sauverTentative(): void {
    if (!this.tentativeUnique) return;
    const existante = this.resultats.tentative(this.utilisateur.id, this.quizId);
    if (existante?.statut === 'terminee') { // soumise depuis un autre onglet
      this.termine = true;
      this.allerAuResultat(existante.resultatId);
      return;
    }
    const tentative: Tentative = {
      userId: this.utilisateur.id, pseudo: this.utilisateur.nom, quiz: this.quiz()!,
      statut: 'en_cours', reponses: this.reponses(), sorties: this.sorties()
    };
    this.resultats.sauverTentative(tentative);
  }

  private terminer(): void {
    this.termine = true;
    this.timerService.stop();

    let id: string | undefined;
    if (this.tentativeUnique) {
      const t = this.resultats.tentative(this.utilisateur.id, this.quizId)!;
      this.resultats.sauverTentative({ ...t, reponses: this.reponses(), sorties: this.sorties() });
      id = this.resultats.soumettre(this.utilisateur.id, this.quizId);
    } else {
      id = this.resultats.enregistrer(this.quiz()!, this.mode, this.utilisateur.id,
        this.utilisateur.nom, this.reponses(), this.sorties()).id;
    }
    this.allerAuResultat(id);
  }

  private allerAuResultat(id: string | undefined): void {
    this.router.navigate(id ? ['/resultats', id] : ['/historique'], { replaceUrl: true });
  }
}
