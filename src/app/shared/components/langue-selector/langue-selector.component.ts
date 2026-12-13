import { Component, inject } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';
import { LangueCode } from '../../models/quiz.model';

@Component({
  selector: 'app-langue-selector',
  standalone: true,
  templateUrl: './langue-selector.component.html',
  styleUrl: './langue-selector.component.scss'
})
export class LangueSelectorComponent {

  protected readonly i18n = inject(I18nService);

  readonly noms: Record<LangueCode, string> = {
    ar: 'ع',
    fr: 'FR',
    en: 'EN'
  };

  choisir(code: LangueCode): void {
    this.i18n.changerLangue(code);
  }
}
