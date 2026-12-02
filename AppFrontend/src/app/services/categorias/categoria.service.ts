import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICategoria } from '../../model';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class CategoriaService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'Categoria');
  }

  getCategorias() : any {
    return this.httpClient.get(`${ this.backendUrl }`);
  }

  getCategoriaById(idCategoria: number) : any {
    return this.httpClient.get(`${ this.backendUrl }/GetById/${idCategoria}`);
  }

  postCategoria(categoria: ICategoria): any {
    return this.httpClient.post<ICategoria>(`${ this.backendUrl }`, categoria);
  }

  putCategoria(categoria: ICategoria): any {
    return this.httpClient.put<ICategoria>(`${ this.backendUrl }`, categoria);
  }

  deleteCategoria(idCategoria: number): any {
    return this.httpClient.delete(`${ this.backendUrl }/${idCategoria}`);
  }
}
