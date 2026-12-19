import { Injectable } from '@angular/core';
import { AuthServiceBase } from './auth.abstract.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends AuthServiceBase {
  constructor() {
    super();
    const token = this.tokenStorage.getAccessToken();
    if (token) {
      this.accessTokenSubject.next(token);
      this.isAuthenticated$.next(true);
    }
  }
}
