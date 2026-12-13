import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { User } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly cle = 'quizmaster.user';
  private readonly _user = signal<User | null>(JSON.parse(localStorage.getItem(this.cle) || 'null'));
  readonly user = this._user.asReadonly();

  async login(email: string, password: string): Promise<User | null> {
    const users = await firstValueFrom(this.http.get<User[]>('/assets/users.json'));
    const trouve = users.find(u => u.email === email.trim().toLowerCase() && u.password === password);
    if (!trouve) return null;
    const { password: _, ...user } = trouve;
    localStorage.setItem(this.cle, JSON.stringify(user));
    this._user.set(user);
    return user;
  }

  logout(): void {
    localStorage.removeItem(this.cle);
    this._user.set(null);
  }

  getCurrentUser(): User | null { return this._user(); }
  isLoggedIn(): boolean { return this._user() !== null; }
}
