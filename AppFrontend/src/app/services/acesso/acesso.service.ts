import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../abstract/base.service';
import { Observable } from 'rxjs';
import { ILogin, IGoogleAuth, IAuth, IAcesso } from '../../model';


@Injectable({
  providedIn: 'root'
})

export class AcessoService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'acesso');
  }

  public signIn(login: ILogin): Observable<any> {
    return this.httpClient.post<ILogin>(`${this.backendUrl}/SignIn`, login);
  }

  public signInWithGoogleAccount(auth: IGoogleAuth): Observable<IAuth> {
    return this.httpClient.post<IGoogleAuth>(`${this.backendUrl}/SignInWithGoogle`, auth);

  }

  public createUsuario(acesso: IAcesso): Observable<any> {
    return this.httpClient.post<IAcesso>(`${this.backendUrl}`, acesso);
  }

  public changePassword(login: ILogin): Observable<any> {
    return this.httpClient.post<ILogin>(`${this.backendUrl}/ChangePassword`, login);
  }

  public refreshToken(refreshToken: string): Observable<any> {
    return this.httpClient.get(`${this.backendUrl}/refreshtoken/${refreshToken}`);
  }
}
