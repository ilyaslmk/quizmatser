import { Directive, ElementRef, OnDestroy, effect, inject, input } from '@angular/core';

// Anime un nombre de 0 jusqu'à sa valeur.
// Utilisation : <span [appCompteur]="42"></span>   ou   <dt [appCompteur]="30" suffixe=" s"></dt>
@Directive({
  selector: '[appCompteur]',
  standalone: true
})
export class CompteurDirective implements OnDestroy {

  appCompteur = input.required<number>();
  duree = input<number>(1000);
  suffixe = input<string>('');

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private frame: number | null = null;
  private affiche = 0;

  constructor() {
    effect(() => {
      const cible = Math.round(this.appCompteur());
      const duree = this.duree();
      const suffixe = this.suffixe();
      this.animer(cible, duree, suffixe);
    });
  }

  private animer(cible: number, duree: number, suffixe: string): void {
    this.annuler();

    const depart = this.affiche;
    const reduit = typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduit || duree <= 0 || depart === cible) {
      this.ecrire(cible, suffixe);
      return;
    }

    const debut = performance.now();

    const pas = (maintenant: number) => {
      const t = Math.min((maintenant - debut) / duree, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ralentit vers la fin
      this.ecrire(Math.round(depart + (cible - depart) * eased), suffixe);

      if (t < 1) {
        this.frame = requestAnimationFrame(pas);
      } else {
        this.frame = null;
      }
    };

    this.frame = requestAnimationFrame(pas);
  }

  private ecrire(valeur: number, suffixe: string): void {
    this.affiche = valeur;
    this.el.nativeElement.textContent = valeur + suffixe;
  }

  private annuler(): void {
    if (this.frame !== null) {
      cancelAnimationFrame(this.frame);
      this.frame = null;
    }
  }

  ngOnDestroy(): void {
    this.annuler();
  }
}
