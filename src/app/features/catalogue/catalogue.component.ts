
import { Component, OnInit, inject } from '@angular/core';
import { QuizService } from '../../core/services/quiz.service';
import { CarteQuizComponent } from '../../shared/components/carte-quiz/carte-quiz.component';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CarteQuizComponent],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent implements OnInit {

  protected readonly quizService = inject(QuizService);

  ngOnInit(): void {
    this.quizService.charger();
  }
}
