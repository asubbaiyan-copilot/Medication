import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { APP_CONFIG } from './app-config.token';
import { HttpPrescriptionRepository } from './http-prescription.repository';

describe('HttpPrescriptionRepository', () => {
  let repository: HttpPrescriptionRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: APP_CONFIG, useValue: { apiBaseUrl: 'http://localhost:3000/api' } },
      ],
    });
    repository = TestBed.inject(HttpPrescriptionRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('passes the patient ID and limit as query parameters', async () => {
    const response = firstValueFrom(repository.loadById('A & B', 10));
    const request = http.expectOne(req => req.url === 'http://localhost:3000/api/prescriptions');
    expect(request.request.params.get('patientId')).toBe('A & B');
    expect(request.request.params.get('limit')).toBe('10');
    request.flush([]);
    await expect(response).resolves.toEqual([]);
  });

  it('propagates patient and prescription request failures', async () => {
    const patient = firstValueFrom(repository.loadByPatient('missing'));
    const patientError = expect(patient).rejects.toMatchObject({ status: 404 });
    http.expectOne('http://localhost:3000/api/patients/missing')
      .flush({}, { status: 404, statusText: 'Not Found' });
    await patientError;

    const prescriptions = firstValueFrom(repository.loadById('missing', 10));
    const prescriptionsError = expect(prescriptions).rejects.toMatchObject({ status: 500 });
    http.expectOne(req => req.url === 'http://localhost:3000/api/prescriptions')
      .flush({}, { status: 500, statusText: 'Server Error' });
    await prescriptionsError;
  });
});
