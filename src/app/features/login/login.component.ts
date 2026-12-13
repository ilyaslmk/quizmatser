import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TPipe } from '../../core/services/i18n.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, TPipe],
  template: `
    <form class="create-container" [formGroup]="form" (ngSubmit)="envoyer()">
      <div class="form-card">
        <div class="form-group"><label>{{ "E-mail" | t }}</label><input type="email" formControlName="email"></div>
        <div class="form-group"><label>{{ "Mot de passe" | t }}</label><input type="password" formControlName="mdp"></div>
        @if (erreur()) { <p role="alert">{{ erreur() | t }}</p> }
        <button class="save-button" [disabled]="form.invalid">{{ "Se connecter" | t }}</button>
      </div>
    </form>`,
  styleUrl: '../creer-quiz/creer-quiz.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  erreur = signal('');
  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    mdp: ['', [Validators.required]]
  });

  async envoyer(): Promise<void> {
    const { email, mdp } = this.form.getRawValue();
    try {
      const user = await this.auth.login(email, mdp);
      if (user) this.router.navigate(['/' + user.role]);
      else this.erreur.set('E-mail ou mot de passe incorrect.');
    } catch {
      this.erreur.set('Connexion impossible.');
    }
  }
}
