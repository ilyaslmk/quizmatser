<<<<<<< HEAD
=======
import { TPipe } from '../../../core/services/i18n.service';
>>>>>>> feature/mohamed

import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Quiz } from '../../models/quiz.model';

@Component({
  selector: 'app-carte-quiz',
  standalone: true,
<<<<<<< HEAD
  imports: [RouterLink],
=======
  imports: [TPipe, RouterLink],
>>>>>>> feature/mohamed
  templateUrl: './carte-quiz.component.html',
  styleUrl: './carte-quiz.component.scss'
})
export class CarteQuizComponent {
  quiz = input.required<Quiz>();
}
