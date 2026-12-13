import { TPipe } from '../../../core/services/i18n.service';

import { Component, inject, input, output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { LangueSelectorComponent } from '../langue-selector/langue-selector.component';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TPipe, LangueSelectorComponent, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  modeSombre = input(false);
  auth = inject(AuthService);
  private router = inject(Router);

  quitter(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  themeChange = output<void>();

}
