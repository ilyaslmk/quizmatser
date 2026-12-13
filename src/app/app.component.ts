
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  readonly modeSombre = signal(false);

  constructor() {
    const savedTheme = localStorage.getItem('quizmaster-theme');
    this.modeSombre.set(savedTheme === 'dark');
  }

  basculerTheme(): void {
    this.modeSombre.update(value => !value);

    localStorage.setItem(
      'quizmaster-theme',
      this.modeSombre() ? 'dark' : 'light'
    );
  }
}
