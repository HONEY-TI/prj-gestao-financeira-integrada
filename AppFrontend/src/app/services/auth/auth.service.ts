import { Injectable } from '@angular/core';
import { AuthServiceBase } from './auth.abstract.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends AuthServiceBase {
}
