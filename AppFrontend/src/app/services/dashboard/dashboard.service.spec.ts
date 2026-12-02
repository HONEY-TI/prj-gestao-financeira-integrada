import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomInterceptor } from '..';
import { environment } from '../../../environments/environment';
import { DashboardService } from './dashboard.service';

describe('Unit Test DashboardService', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers:[DashboardService,
        { provide: HTTP_INTERCEPTORS, useClass: CustomInterceptor, multi: true, }
      ]
    });
  });
  it('should be created', inject([DashboardService], (service: DashboardService) => {
    // Assert
    expect(service).toBeTruthy();
  }));

  it('should send the year as an ISO date', inject(
    [DashboardService, HttpTestingController],
    (service: DashboardService, httpMock: HttpTestingController) => {
      service.getDataGraphicByYear(new Date(2026, 0, 1)).subscribe();

      const req = httpMock.expectOne(`${environment.BACKEND_URL}/graficos/Bar/2026-01-01`);
      expect(req.request.method).toBe('GET');
      req.flush({});
      httpMock.verify();
    }
  ));
});
