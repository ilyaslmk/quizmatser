<<<<<<< HEAD
import { Component } from '@angular/core';

@Component({
  selector: 'app-langue-selector',
  imports: [],
=======
import { Component, inject, signal, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/services/i18n.service';
import { LangueCode } from '../../../shared/models/quiz.model';

@Component({
  selector: 'app-langue-selector',
  standalone: true,
  imports: [CommonModule],
>>>>>>> feature/mohamed
  templateUrl: './langue-selector.component.html',
  styleUrl: './langue-selector.component.scss'
})
export class LangueSelectorComponent {
<<<<<<< HEAD

}
=======
  i18n = inject(I18nService);
  private eRef = inject(ElementRef);

  isOpen = signal(false);

  langues: { code: LangueCode; nom: string; flag: string }[] = [
    { code: 'ar', nom: 'العربية', flag: '/assets/flags/ar.svg' },
    { code: 'fr', nom: 'Français', flag: '/assets/flags/fr.svg' },
    { code: 'en', nom: 'English', flag: '/assets/flags/en.svg' }
  ];

  get currentLang() {
    return this.langues.find(l => l.code === this.i18n.langue()) || this.langues[1];
  }

  toggleDropdown(): void {
    this.isOpen.update(v => !v);
  }

  selectLang(code: LangueCode): void {
    this.i18n.changer(code);
    this.isOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  clickout(event: Event): void {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
}
>>>>>>> feature/mohamed
