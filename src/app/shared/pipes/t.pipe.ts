import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

// Utilisation dans un template : {{ 'nav.accueil' | t }}  ou  {{ 'carte.questions' | t:{ n: 5 } }}
// pure: false  => le texte se met à jour dès que la langue change.
@Pipe({
  name: 't',
  standalone: true,
  pure: false
})
export class TPipe implements PipeTransform {

  private readonly i18n = inject(I18nService);

  transform(cle: string, params?: Record<string, string | number | null>): string {
    return this.i18n.t(cle, params);
  }
}
