import { TPipe } from '../../../core/services/i18n.service';
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-pseudo-form',
  imports: [TPipe, ],
  templateUrl: './pseudo-form.component.html',
  styleUrl: './pseudo-form.component.scss'
})
export class PseudoFormComponent {
  valider = output<string>();

  envoyer(valeur: string): void {
    if (valeur.trim()) this.valider.emit(valeur.trim());
  }

}
