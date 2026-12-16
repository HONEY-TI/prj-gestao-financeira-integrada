import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, tap, catchError, shareReplay } from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class ImagemPerfilService extends BaseService {
  httpClient: HttpClient;

  private cachedImage: ArrayBuffer | null = null;
  private cachedAccessToken: string | null = null;
  private imageRequest$: Observable<ArrayBuffer | null> | null = null;

  constructor() {
    const httpClient = inject(HttpClient);
    super(httpClient, 'Usuario');
    this.httpClient = httpClient;
  }

  public getImagemPerfilUsuario(): Observable<ArrayBuffer | null> {
    const accessToken = localStorage.getItem('@access-token');

    // A imagem pertence à identidade do token. Nunca reutilizar o cache
    // depois que outro usuário autenticou na mesma sessão da SPA.
    if (this.cachedAccessToken !== accessToken) {
      this.cachedImage = null;
      this.imageRequest$ = null;
      this.cachedAccessToken = accessToken;
    }

    if (this.cachedImage !== null) {
      return of(this.cachedImage);
    }

    if (this.imageRequest$) {
      return this.imageRequest$;
    }

    this.imageRequest$ = this.httpClient
      .get(`${this.backendUrl}/GetProfileImage`, { responseType: 'arraybuffer' })
      .pipe(
        tap((response: ArrayBuffer) => {
          this.cachedImage = response;
          this.cachedAccessToken = accessToken;
        }),
        catchError(() => of(null)),
        shareReplay(1),
      );

    return this.imageRequest$;
  }

  updateImagemPerfilUsuario(file: File): Observable<ArrayBuffer> {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient
      .put(`${this.backendUrl}/UpdateProfileImage`, formData, { responseType: 'arraybuffer' })
      .pipe(
        tap((response: ArrayBuffer) => {
          if (response && response.byteLength >= 0) {
            this.cachedImage = response;
            this.cachedAccessToken = localStorage.getItem('@access-token');
            this.imageRequest$ = of(response);
          }
        }),
      );
  }
}
