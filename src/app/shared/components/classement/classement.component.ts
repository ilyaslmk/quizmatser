<<<<<<< HEAD
import { Component } from '@angular/core';

@Component({
  selector: 'app-classement',
  imports: [],
=======
import { Component, computed, input } from '@angular/core';
import { EntreeClassement } from '../../models/quiz.model';
import { TPipe } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-classement',
  imports: [TPipe],
>>>>>>> feature/mohamed
  templateUrl: './classement.component.html',
  styleUrl: './classement.component.scss'
})
export class ClassementComponent {
<<<<<<< HEAD

=======
  quizId = input.required<string>();
  top = computed(() => (JSON.parse(localStorage.getItem('quizmaster.classement') || '[]') as EntreeClassement[])
    .filter(e => e.quizId === this.quizId())
    .sort((a, b) => b.score / b.total - a.score / a.total)
    .slice(0, 5));
>>>>>>> feature/mohamed
}
