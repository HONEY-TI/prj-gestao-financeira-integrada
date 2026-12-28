import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  defaultIfEmpty,
  map,
  Observable,
  of,
  shareReplay,
  Subject,
  takeUntil,
  tap,
} from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class ImagemPerfilService extends BaseService {
  httpClient: HttpClient;

  private cachedImage: ArrayBuffer | null = null;
  private cachedAccessToken: string | null = null;
  private imageRequest$: Observable<ArrayBuffer | null> | null = null;
  private imageRequestCancel$?: Subject<void>;
  private readonly profileImageChangedSubject = new BehaviorSubject<ArrayBuffer | null>(null);
  private cacheVersion = 0;
  public readonly profileImageChanged$ = this.profileImageChangedSubject.asObservable();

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
      this.clearImagemPerfilUsuario();
      this.cachedAccessToken = accessToken;
    }

    if (this.cachedImage !== null) {
      return of(this.cachedImage);
    }

    if (this.imageRequest$) {
      return this.imageRequest$;
    }

    const requestVersion = this.cacheVersion;
    const requestCancel$ = new Subject<void>();
    this.imageRequestCancel$ = requestCancel$;
    this.imageRequest$ = this.httpClient
      .get(`${this.backendUrl}/GetProfileImage`, { responseType: 'arraybuffer' })
      .pipe(
        map((response: ArrayBuffer | null) => response && response.byteLength > 0 ? response : null),
        catchError(() => of(null)),
        tap((response: ArrayBuffer | null) => {
          if (requestVersion === this.cacheVersion && this.cachedAccessToken === accessToken) {
            this.cachedImage = response;
            this.profileImageChangedSubject.next(response);
          }
        }),
        takeUntil(requestCancel$),
        defaultIfEmpty(null),
        shareReplay(1),
      );

    return this.imageRequest$;
  }

  public refreshImagemPerfilUsuario(): Observable<ArrayBuffer | null> {
    this.clearImagemPerfilUsuario();
    return this.getImagemPerfilUsuario();
  }

  public clearImagemPerfilUsuario(): void {
    const requestCancel$ = this.imageRequestCancel$;
    this.imageRequestCancel$ = undefined;
    this.cacheVersion++;
    this.cachedImage = null;
    this.cachedAccessToken = null;
    this.imageRequest$ = null;
    this.profileImageChangedSubject.next(null);
    requestCancel$?.next();
    requestCancel$?.complete();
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
            this.profileImageChangedSubject.next(response);
          }
        }),
      );
  }
}
