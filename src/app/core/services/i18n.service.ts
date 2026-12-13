<<<<<<< HEAD
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class I18nService {

  constructor() { }
=======
import { Injectable, Pipe, PipeTransform, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LangueCode } from '../../shared/models/quiz.model';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private http = inject(HttpClient);
  private dico = signal<Record<string, string>>({});
  readonly langue = signal<LangueCode>('fr');

  constructor() {
    this.changer((localStorage.getItem('quizmaster-langue') as LangueCode) || 'fr');
  }

  changer(l: LangueCode): void {
    this.langue.set(l);
    localStorage.setItem('quizmaster-langue', l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    this.http.get<Record<string, string>>(`/assets/i18n/${l}.json`).subscribe(d => this.dico.set(d));
  }

  t(cle: string): string {
    return this.dico()[cle] ?? cle;
  }
}

@Pipe({ name: 't', pure: false })
export class TPipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(cle: string): string {
    return this.i18n.t(cle);
  }
>>>>>>> feature/mohamed
}
