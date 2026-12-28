import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { BaseService } from '../abstract/base.service';
import { Observable } from 'rxjs';
import { ILogin, IGoogleAuth, IAuth, IAcesso } from '../../model';

@Injectable({
  providedIn: 'root',
})
export class AcessoService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'acesso');

    this.httpClient = httpClient;
  }

  public signIn(login: ILogin): Observable<IAuth> {
    return this.httpClient.post<IAuth>(`${this.backendUrl}/SignIn`, login);
  }

  public signInWithGoogleAccount(auth: IGoogleAuth): Observable<IAuth> {
    return this.httpClient.post<IGoogleAuth>(`${this.backendUrl}/SignInWithGoogle`, auth);
  }

  public createUsuario(acesso: IAcesso): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.backendUrl}`, acesso);
  }

  public changePassword(login: ILogin): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.backendUrl}/ChangePassword`, login);
  }

  public revokeToken(refreshToken?: string): Observable<void> {
    return this.httpClient.post<void>(
      `${this.backendUrl}/RevokeToken`,
      refreshToken ? { refreshToken } : null,
    );
  }

  public refreshToken(refreshToken: string): Observable<IAuth> {
    return this.httpClient.post<IAuth>(`${this.backendUrl}/refreshtoken`, { refreshToken });
  }
}
