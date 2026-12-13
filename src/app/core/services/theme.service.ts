import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'light' | 'dark';
const CLE = 'quizmaster.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {

  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => document.documentElement.dataset['theme'] = this.theme());
  }

  basculer(): void {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
    localStorage.setItem(CLE, this.theme());
  }

  private initial(): Theme {
    const sauve = localStorage.getItem(CLE);
    if (sauve === 'dark' || sauve === 'light') return sauve;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
