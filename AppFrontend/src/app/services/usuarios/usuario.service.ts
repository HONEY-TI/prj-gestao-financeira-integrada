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

  postUsuario(usuario: IUsuario): unknown {
    return this.httpClient.post<IUsuario>(`${this.backendUrl}`, usuario);
  }

  putUsuario(usuario: IUsuario): Observable<IUsuario> {
    return this.httpClient.put<IUsuario>(`${this.backendUrl}`, usuario);
  }

  deleteUsuario(usuario: IUsuario): unknown {
    return this.httpClient.delete<IUsuario>(`${this.backendUrl}`, { body: usuario });
  }
}
