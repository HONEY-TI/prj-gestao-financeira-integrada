import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ICategoria } from '../../model';
import { Observable } from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Categoria');

    this.httpClient = httpClient;
  }

  getCategorias(): Observable<ICategoria[]> {
    return this.httpClient.get<ICategoria[]>(`${this.backendUrl}`);
  }

  getCategoriaById(idCategoria: string | number): Observable<ICategoria> {
    return this.httpClient.get<ICategoria>(`${this.backendUrl}/GetById/${idCategoria}`);
  }

  postCategoria(categoria: ICategoria): Observable<ICategoria> {
    return this.httpClient.post<ICategoria>(`${this.backendUrl}`, categoria);
  }

  putCategoria(categoria: ICategoria): Observable<ICategoria> {
    return this.httpClient.put<ICategoria>(`${this.backendUrl}`, categoria);
  }

  deleteCategoria(idCategoria: string | number): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${this.backendUrl}/${idCategoria}`);
  }
}
