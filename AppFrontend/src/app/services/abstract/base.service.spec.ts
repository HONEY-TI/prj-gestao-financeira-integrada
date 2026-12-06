/// <reference types="jasmine" />
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { BaseService } from './base.service';

class TestBaseService extends BaseService {
  getBackendUrl(): string {
    return this.backendUrl;
  }

  getHttpClient(): HttpClient {
    return this.http;
  }
}

describe('BaseService', () => {
  let http: HttpClient;
  let service: TestBaseService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });

    http = TestBed.inject(HttpClient);
    service = new TestBaseService(http, 'test');
  });

  it('deve expor a URL base do backend configurada no environment', () => {
    expect(service.getBackendUrl()).toBe(`${environment.backend_url}/test`);
  });

  it('deve manter o HttpClient recebido pelas classes concretas', () => {
    expect(service.getHttpClient()).toBe(http);
  });
});
