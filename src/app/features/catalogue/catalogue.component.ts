import { TPipe } from '../../shared/pipes/t.pipe';

import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { CarteQuizComponent } from '../../shared/components/carte-quiz/carte-quiz.component';
import { ModeQuiz } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CarteQuizComponent, TPipe],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent implements OnInit {

  protected readonly quizService = inject(QuizService);
  // undefined = catalogue complet ; sinon page « TD » ou « Examens »
  protected readonly filtre = inject(ActivatedRoute).snapshot.data['filtre'] as ModeQuiz | undefined;

  ngOnInit(): void {
    this.quizService.charger();
  }
}
