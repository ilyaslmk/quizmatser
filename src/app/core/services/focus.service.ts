import { Injectable, signal } from '@angular/core';

// Mode concentration : true pendant un TD ou un examen (la navbar est masquée)
@Injectable({ providedIn: 'root' })
export class FocusService {
  readonly actif = signal(false);
}
