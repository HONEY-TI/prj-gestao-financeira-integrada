import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { ImagemPerfilService } from './imagem.perfil.service';

describe('ImagemPerfilService Unit Test', () => {
  let file: File;
  let service: ImagemPerfilService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    file = new File(['Mock File Test'], 'image.png', { type: 'image/jpg' });
    localStorage.setItem('@access-token', 'token-one');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ImagemPerfilService]
    });

    service = TestBed.inject(ImagemPerfilService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.removeItem('@access-token');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send a GET request to getImagemPerfilUsuario', () => {
    const mockResponse = new ArrayBuffer(8);

    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBeTruthy();
      expect(response?.byteLength).toBe(mockResponse.byteLength);
    });

    const expectedUrl = `${environment.backend_url}/Usuario/GetProfileImage`;
    const req = httpMock.expectOne(expectedUrl);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

  it('should send a PUT request to updateImagemPerfilUsuario', () => {
    const mockResponse = new ArrayBuffer(16);

    service.updateImagemPerfilUsuario(file).subscribe((response: ArrayBuffer) => {
      expect(response).toBeTruthy();
      expect(response.byteLength).toBe(mockResponse.byteLength);
    });

    const expectedUrl = `${environment.backend_url}/Usuario/UpdateProfileImage`;
    const req = httpMock.expectOne(expectedUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.has('file')).toBeTrue();

    req.flush(mockResponse);
  });

  it('should return cached image if already fetched', () => {
    const cached = new ArrayBuffer(4);
    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(cached);
    });

    const req = httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`);
    req.flush(cached);

    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(cached);
    });

    httpMock.expectNone(`${environment.backend_url}/Usuario/GetProfileImage`);
  });

  it('fetches a fresh image when explicitly refreshed', () => {
    const first = new ArrayBuffer(4);
    service.getImagemPerfilUsuario().subscribe();
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(first);

    const fresh = new ArrayBuffer(8);
    service.refreshImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(fresh);
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(fresh);
  });

  it('discards the previous image when the authenticated user changes', () => {
    const first = new ArrayBuffer(4);
    service.getImagemPerfilUsuario().subscribe();
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(first);

    localStorage.setItem('@access-token', 'token-two');
    const second = new ArrayBuffer(8);
    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(second);
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(second);

    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(second);
    });
    httpMock.expectNone(`${environment.backend_url}/Usuario/GetProfileImage`);
  });

  it('cancels a pending request and emits null to its subscribers when cleared', () => {
    const received: (ArrayBuffer | null)[] = [];
    let completed = false;
    service.getImagemPerfilUsuario().subscribe({
      next: (response) => received.push(response),
      complete: () => (completed = true),
    });
    const pendingRequest = httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`);

    service.clearImagemPerfilUsuario();

    expect(pendingRequest.cancelled).toBeTrue();
    expect(received).toEqual([null]);
    expect(completed).toBeTrue();

    const freshResult = new ArrayBuffer(8);
    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(freshResult);
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(freshResult);

    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBe(freshResult);
    });
    httpMock.expectNone(`${environment.backend_url}/Usuario/GetProfileImage`);
  });

  it('returns no image for empty, 204, and failed responses', () => {
    service.getImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBeNull();
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(new ArrayBuffer(0));

    service.refreshImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBeNull();
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(null, {
      status: 204,
      statusText: 'No Content',
    });

    service.refreshImagemPerfilUsuario().subscribe((response) => {
      expect(response).toBeNull();
    });
    httpMock.expectOne(`${environment.backend_url}/Usuario/GetProfileImage`).flush(null, {
      status: 500,
      statusText: 'Server Error',
    });
  });
});
