
import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TimerService {

  private intervalId: ReturnType<typeof setInterval> | null = null;

  private readonly _tempsRestant = signal<number>(0);
  private readonly _enCours = signal<boolean>(false);

  readonly tempsRestant = this._tempsRestant.asReadonly();
  readonly enCours = this._enCours.asReadonly();

  constructor() {
    effect(() => {
      if (this._tempsRestant() <= 0) {
        this.stop();
      }
    });
  }

  demarrer(duree: number): void {
    this.stop();

    this._tempsRestant.set(duree);
    this._enCours.set(true);

    this.intervalId = setInterval(() => {
      this._tempsRestant.update(temps => temps - 1);
    }, 1000);
  }

  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this._enCours.set(false);
  }

  reinitialiser(duree: number): void {
    this.stop();
    this._tempsRestant.set(duree);
  }

  reprendre(): void {
    if (this._tempsRestant() <= 0 || this._enCours()) {
      return;
    }

    this._enCours.set(true);

    this.intervalId = setInterval(() => {
      this._tempsRestant.update(temps => temps - 1);
    }, 1000);
  }
}
