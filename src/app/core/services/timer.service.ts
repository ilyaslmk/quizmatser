import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TimerService {

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private readonly _tempsRestant = signal(0);
  readonly tempsRestant = this._tempsRestant.asReadonly();

  demarrer(duree: number, expire: () => void): void {
    this.stop();
    const fin = Date.now() + duree * 1000;
    this._tempsRestant.set(duree);

    this.intervalId = setInterval(() => {
      const reste = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      this._tempsRestant.set(reste);
      if (reste === 0) {
        this.stop();
        expire();
      }
    }, 250);
  }

  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
