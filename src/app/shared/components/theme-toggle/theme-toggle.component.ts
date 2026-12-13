import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { TPipe } from '../../pipes/t.pipe';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [TPipe],
  template: `
    <button type="button" (click)="theme.basculer()" [attr.aria-label]="'theme.basculer' | t" [title]="'theme.basculer' | t">
      <span class="material-symbols-outlined" aria-hidden="true">{{ theme.theme() === 'dark' ? 'light_mode' : 'dark_mode' }}</span>
    </button>`,
  styles: `button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--surface); border: 1px solid var(--border); }`
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
}
