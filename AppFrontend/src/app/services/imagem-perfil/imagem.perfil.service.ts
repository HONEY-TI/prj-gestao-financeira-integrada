import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, tap, catchError } from 'rxjs';
import { BaseService } from '../abstract/base.service';
import { EMPTY } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ImagemPerfilService extends BaseService {
  httpClient: HttpClient;

  private cachedImage: ArrayBuffer | null = null;

  constructor() {
    const httpClient = inject(HttpClient);
    super(httpClient, 'Usuario');
    this.httpClient = httpClient;
  }

  public getImagemPerfilUsuario(): Observable<ArrayBuffer | null> {
    return this.httpClient
      .get(`${this.backendUrl}/GetProfileImage`, { responseType: 'arraybuffer' })
      .pipe(
        tap((response: ArrayBuffer) => {
          if (response && response.byteLength > 1) {
            this.cachedImage = response;
          }
        }),
        catchError(() => of(null))
      );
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
          }
        }),
      );
  }
}
