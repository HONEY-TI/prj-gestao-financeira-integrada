import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { IUsuario } from '../../model';
import { Observable } from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Usuario');

    this.httpClient = httpClient;
  }

  getUsuario(): Observable<IUsuario> {
    return this.httpClient.get<IUsuario>(`${this.backendUrl}`);
  }

  postUsuario(usuario: IUsuario): Observable<IUsuario> {
    return this.httpClient.post<IUsuario>(`${this.backendUrl}`, usuario);
  }

  putUsuario(usuario: IUsuario): Observable<IUsuario> {
    return this.httpClient.put<IUsuario>(`${this.backendUrl}`, usuario);
  }

  deleteUsuario(usuario: IUsuario): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${this.backendUrl}`, { body: usuario });
  }

  getThemePreference(): Observable<{ theme: 'light' | 'dark' }> {
    return this.httpClient.get<{ theme: 'light' | 'dark' }>(`${this.backendUrl}/Theme`);
  }

  setThemePreference(theme: 'light' | 'dark'): Observable<void> {
    return this.httpClient.put<void>(`${this.backendUrl}/Theme`, { theme });
  }
}
