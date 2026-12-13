<<<<<<< HEAD
=======
import { TPipe } from '../../core/services/i18n.service';
>>>>>>> feature/mohamed

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
<<<<<<< HEAD
  imports: [RouterLink],
=======
  imports: [TPipe, RouterLink],
>>>>>>> feature/mohamed
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {

}
