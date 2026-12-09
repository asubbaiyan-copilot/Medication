import { Injectable, Signal, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { PharmacyDrugRepository } from './drug-repository';
import { Continent, Country } from '../domain/continent';
import { DocutrackInstance } from '../domain/docutrackInstance';
import { Drug } from '../domain/drug';
import { LtcInstance } from '../domain/LtcInstance';
import { Pharmacy } from '../domain/pharmacy';
import { ContinentRepository } from './continent-repository';
import { IPharmacyServices } from './pharmacy-services';

const EMPTY_SIGNAL = signal<readonly never[]>([]).asReadonly();

@Injectable()
export class HybridPharmacyServices implements IPharmacyServices {
  getAllDrugs(): Observable<Drug[]> {
    throw new Error('Method not implemented.');
  }
  private readonly continentRepository = inject(ContinentRepository);
  private readonly drugRepository = inject(PharmacyDrugRepository);
  private readonly continentList = signal<readonly Continent[]>([]);

  readonly pharmacies = EMPTY_SIGNAL as Signal<readonly Pharmacy[]>;
  readonly docutrackInstancesList = EMPTY_SIGNAL as Signal<readonly DocutrackInstance[]>;
  readonly ltcInstances = EMPTY_SIGNAL as Signal<readonly LtcInstance[]>;
  readonly drugs = EMPTY_SIGNAL as Signal<readonly Drug[]>;
  readonly continents = this.continentList.asReadonly();

  getContinents(): Observable<readonly Continent[]> {
    return this.continentRepository.loadAll().pipe(
      tap(continents => this.continentList.set(continents))
    );
  }

  getCountries(continentId: string): Observable<readonly Country[]> {
    return this.continentRepository.loadCountries(continentId);
  }

  searchContinents(term: string): Observable<readonly Continent[]> {
    return this.continentRepository.searchContinents(term).pipe(
      tap(continents => this.continentList.set(continents))
    );
  }
  getDrugsById(id: string): Observable<Drug> {
    return this.drugRepository.getDrugs(id);
  }
}
