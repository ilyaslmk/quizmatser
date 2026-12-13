import { TPipe } from '../../shared/pipes/t.pipe';

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompteurDirective } from '../../shared/directives/compteur.directive';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink, TPipe, CompteurDirective],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {

}
