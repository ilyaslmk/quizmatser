import { TPipe } from '../../../shared/pipes/t.pipe';

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LangueSelectorComponent } from '../langue-selector/langue-selector.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TPipe, LangueSelectorComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {}
