import { Injectable, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LangueCode } from '../../shared/models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class I18nService {

  private readonly http = inject(HttpClient);
  private readonly cleStockage = 'quizmaster.langue';

  readonly langues: LangueCode[] = ['ar', 'fr', 'en'];

  // Langue courante (signal) et dictionnaire de la langue chargée
  readonly langue = signal<LangueCode>(this.langueInitiale());
  private readonly traductions = signal<Record<string, string>>({});

  constructor() {
    // À chaque changement de langue : mettre à jour <html lang> et <html dir>
    effect(() => {
      const code = this.langue();
      document.documentElement.lang = code;
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    });
  }

  // Appelée une fois au démarrage (voir app.config.ts)
  init(): Promise<void> {
    return this.charger(this.langue());
  }

  async changerLangue(code: LangueCode): Promise<void> {
    await this.charger(code);
    this.langue.set(code);
    localStorage.setItem(this.cleStockage, code);
  }

  // Traduit une clé. Les {param} du texte sont remplacés par les valeurs de params.
  t(cle: string, params?: Record<string, string | number | null>): string {
    let texte = this.traductions()[cle] ?? cle;

    if (params) {
      for (const [nom, valeur] of Object.entries(params)) {
        texte = texte.replaceAll(`{${nom}}`, String(valeur ?? ""));
      }
    }

    return texte;
  }

  private async charger(code: LangueCode): Promise<void> {
    try {
      const dico = await firstValueFrom(
        this.http.get<Record<string, string>>(`/assets/i18n/${code}.json`)
      );
      this.traductions.set(dico);
    } catch {
      this.traductions.set({});
    }
  }

  private langueInitiale(): LangueCode {
    const sauvee = localStorage.getItem(this.cleStockage);
    return sauvee === 'ar' || sauvee === 'en' || sauvee === 'fr' ? sauvee : 'fr';
  }
}
