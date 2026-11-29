import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '../../../../app-config.token';
import { ContinentRepository } from '../../services/continent-repository';
import { HttpContinentRepository } from './http-continent.repository';

describe('HttpContinentRepository', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: APP_CONFIG, useValue: { apiBaseUrl: 'http://localhost:3000' } },
        { provide: ContinentRepository, useClass: HttpContinentRepository },
      ],
    });
  });

  it('loads all continents from /continents', async () => {
    const response = TestBed.inject(ContinentRepository).loadAll();
    const http = TestBed.inject(HttpTestingController);

    http.expectOne('http://localhost:3000/continents').flush([]);

    await expect(response).resolves.toEqual([]);
    http.verify();
  });

  it('loads the countries of one continent from /continents/:id', async () => {
    const countries = [{ id: 'US', name: 'United States' }];
    const response = TestBed.inject(ContinentRepository).loadCountries('north-america');
    const http = TestBed.inject(HttpTestingController);

    http
      .expectOne('http://localhost:3000/continents/north-america')
      .flush({ id: 'north-america', name: 'North America', countries });

    await expect(response).resolves.toEqual(countries);
    http.verify();
  });
});
