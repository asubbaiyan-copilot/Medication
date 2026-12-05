import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom, map, Observable, of, catchError } from 'rxjs';
import { APP_CONFIG } from '../../../../app-config.token';
import { Continent, Country } from '../../domain/continent';
import { ContinentRepository } from '../../services/continent-repository';

@Injectable({ providedIn: 'root' })
export class HttpContinentRepository extends ContinentRepository {
  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);
  private readonly apiUrl = `${this.config.apiBaseUrl}/continents`;

  loadAll(): Observable<readonly Continent[]> {
    return this.http
      .get<readonly Continent[]>
          (this.apiUrl)
      .pipe(
        map((continents) => continents),
        catchError((error) => {
          console.error('Failed to load continents', error);
          return of<readonly Continent[]>([]);
        })
      );
  }

  loadCountries(continentId: string): Observable<readonly Country[]> {
    console.log(`Loading countries for continentId: ${continentId}`);
    return this.http
      .get<Continent>(
          `${this.apiUrl}/${encodeURIComponent(continentId)}`
        )
      .pipe(
        map((continent) => continent.countries)
      );
  }
  
 searchContinents(term: string): Observable<readonly Continent[]> {

  console.log(`Searching continents with term: ${term}`);
 
  return this.http.get<readonly Continent[]>(
    `${this.apiUrl}/search`,
    {
      params: { term }
    }
  );

}
}
