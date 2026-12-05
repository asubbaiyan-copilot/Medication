
import { Continent, Country } from "../domain/continent";
import { Observable } from "rxjs";
export abstract class ContinentRepository {
  abstract loadAll(): Observable<readonly Continent[]>;
  abstract loadCountries(continentId: string): Observable<readonly Country[]>;
  abstract searchContinents(term: string): Observable<readonly Continent[]>;
}
