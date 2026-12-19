import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export abstract class BaseService {
  protected backendUrl: string;

  constructor(protected readonly http: HttpClient, protected readonly recurso: string) {
    this.backendUrl = `${environment.backend_url}/${recurso}`;
  }

}
