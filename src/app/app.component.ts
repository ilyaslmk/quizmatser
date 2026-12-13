import { Component, effect, inject, untracked } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AuthService } from './core/services/auth.service';
import { FocusService } from './core/services/focus.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  protected readonly auth = inject(AuthService);
  protected readonly focus = inject(FocusService);

  constructor() {
    inject(ThemeService); // applique le thème dès le démarrage
    const router = inject(Router);
    let etaitConnecte = false;
    effect(() => {
      const connecte = !!this.auth.utilisateur();
      if (etaitConnecte && !connecte) untracked(() => router.navigate(['/connexion']));
      etaitConnecte = connecte;
    });
  }
}
