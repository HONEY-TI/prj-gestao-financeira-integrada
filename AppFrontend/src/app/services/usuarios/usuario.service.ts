import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IUsuario } from '../../model';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class UsuarioService  extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'Usuario');
  }

  getUsuario(): any {
    return this.httpClient.get(`${ this.backendUrl }`);
  }

  postUsuario(usuario: IUsuario): any {
    return this.httpClient.post<IUsuario>(`${ this.backendUrl }`, usuario);
  }

  putUsuario(usuario: IUsuario): any {
    return this.httpClient.put<IUsuario>(`${ this.backendUrl }`, usuario);
  }

  deleteUsuario(usuario: IUsuario): any {
    return this.httpClient.delete<IUsuario>(`${ this.backendUrl }`, { body: usuario });
  }
}
