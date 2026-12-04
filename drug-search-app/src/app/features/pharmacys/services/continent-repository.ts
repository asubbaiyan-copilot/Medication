
import { Continent, Country } from "../domain/continent";
import { Observable } from "rxjs";
export abstract class ContinentRepository {
  abstract loadAll(): Promise<readonly Continent[]>;
  abstract loadCountries(continentId: string): Promise<readonly Country[]>;
  abstract searchContinents(term: string): Observable<readonly Continent[]>;
}
