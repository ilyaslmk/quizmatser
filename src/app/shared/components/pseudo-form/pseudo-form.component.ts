<<<<<<< HEAD
import { Component } from '@angular/core';

@Component({
  selector: 'app-pseudo-form',
  imports: [],
=======
import { TPipe } from '../../../core/services/i18n.service';
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-pseudo-form',
  imports: [TPipe, ],
>>>>>>> feature/mohamed
  templateUrl: './pseudo-form.component.html',
  styleUrl: './pseudo-form.component.scss'
})
export class PseudoFormComponent {
<<<<<<< HEAD
=======
  valider = output<string>();

  envoyer(valeur: string): void {
    if (valeur.trim()) this.valider.emit(valeur.trim());
  }
>>>>>>> feature/mohamed

}
