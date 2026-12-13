import { TPipe } from '../../../shared/pipes/t.pipe';

import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Quiz, ModeQuiz } from '../../models/quiz.model';

@Component({
  selector: 'app-carte-quiz',
  standalone: true,
  imports: [RouterLink, TPipe],
  templateUrl: './carte-quiz.component.html',
  styleUrl: './carte-quiz.component.scss'
})
export class CarteQuizComponent {
  quiz = input.required<Quiz>();
  mode = input<ModeQuiz>('td');
}
