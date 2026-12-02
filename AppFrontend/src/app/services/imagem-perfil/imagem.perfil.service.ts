import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class ImagemPerfilService extends BaseService {
  private cachedImage: ArrayBuffer | null = null;

  
    constructor(public httpClient: HttpClient) {
      super(httpClient, 'Usuario');
    }
  getImagemPerfilUsuario(): Observable<ArrayBuffer> {
    if (this.cachedImage) {
      return of(this.cachedImage);
    }

    return this.httpClient
      .get(`${this.backendUrl}/GetProfileImage`, { responseType: 'arraybuffer' })
      .pipe(
        tap((response: ArrayBuffer) => {
          if (response && response.byteLength >= 0) {
            this.cachedImage = response;
          }
        })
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
        })
      );
  }
}
