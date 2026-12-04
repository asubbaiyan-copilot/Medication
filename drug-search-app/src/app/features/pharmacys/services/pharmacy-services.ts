import { inject, Injectable, signal } from '@angular/core';
import { PharmacyRepository } from "./pharmacy-repository";
import { DocutrackRepository } from "./docutrack-repository";
 
import { LtcInstance } from "../domain/LtcInstance";
import { Pharmacy } from "../domain/pharmacy";
import { DocutrackInstance } from "../domain/docutrackInstance";
import { LtcRepository } from './ltc-repository';
import { Drug } from '../domain/drug';
import { PharmacyDrugRepository } from './drug-repository';
import { Continent, Country } from '../domain/continent';
import { ContinentRepository } from './continent-repository';
import { Observable } from 'rxjs';
 
@Injectable({ providedIn: 'root' }) 
export class PharmacyServices {
    private readonly pharmacyRepository: PharmacyRepository = inject(PharmacyRepository);
    private readonly docutrackRepository: DocutrackRepository = inject(DocutrackRepository);
    private readonly ltcRepository: LtcRepository = inject(LtcRepository);
    private readonly drugRepository: PharmacyDrugRepository = inject(PharmacyDrugRepository);
    private readonly continentRepository: ContinentRepository = inject(ContinentRepository);
    
    private readonly pharmacys = signal<readonly Pharmacy[]>([]);
    private readonly docutrackInstances = signal<readonly DocutrackInstance[]>([]);
    private readonly ltcs  = signal<readonly LtcInstance[]>([]);
    private readonly drugList = signal<readonly Drug[]>([]);
    private readonly continentList = signal<readonly Continent[]>([]);

    readonly pharmacies = this.pharmacys.asReadonly();
    readonly docutrackInstancesList = this.docutrackInstances.asReadonly();
    readonly ltcInstances = this.ltcs.asReadonly();
    readonly drugs = this.drugList.asReadonly();
    readonly continents = this.continentList.asReadonly();

    constructor() {
        this.loadPharmacies();
    }


    private loadPharmacies() :void {
        this.pharmacyRepository.loadAll().then((pharmacies) => this.pharmacys.set(pharmacies)).catch((error) => console.error(error));
        this.docutrackRepository.loadAll().then((instances) => this.docutrackInstances.set(instances)).catch((error) => console.error(error));
        this.ltcRepository.loadAll().then((ltcs) => this.ltcs.set(ltcs)).catch((error) => console.error(error));
        this.drugRepository.loadAll().then((drugs) => this.drugList.set(drugs)).catch((error) => console.error(error));
        this.continentRepository.loadAll().then((continents) => this.continentList.set(continents)).catch((error) => console.error(error));
    }

    getContinents(): Promise<readonly Continent[]> {
        return this.continentRepository.loadAll();
    }

    getCountries(continentId: string): Observable<readonly Country[]> {
        return this.continentRepository.loadCountries(continentId);
    }
    searchContinents(term: string): Observable<readonly Continent[]> {
        return this.continentRepository.searchContinents(term);
    }
}