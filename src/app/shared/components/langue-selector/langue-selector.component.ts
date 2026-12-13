import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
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
  private readonly hote = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly ouvert = signal(false);
  readonly noms: Record<LangueCode, string> = { ar: 'العربية', fr: 'Français', en: 'English' };

  choisir(code: LangueCode): void {
    this.i18n.changerLangue(code);
    this.ouvert.set(false);
  }

  @HostListener('document:click', ['$event.target'])
  clicExterieur(cible: Node): void {
    if (!this.hote.nativeElement.contains(cible)) this.ouvert.set(false);
  }

  @HostListener('keydown.escape')
  fermer(): void {
    this.ouvert.set(false);
  }
}
