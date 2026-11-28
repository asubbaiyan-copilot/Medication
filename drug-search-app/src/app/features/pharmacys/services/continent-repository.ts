import { Continent, Country } from "../domain/continent";

export abstract class ContinentRepository {
  abstract loadAll(): Promise<readonly Continent[]>;
  abstract loadCountries(continentId: string): Promise<readonly Country[]>;
}
