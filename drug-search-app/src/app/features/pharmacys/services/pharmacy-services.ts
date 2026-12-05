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
import { forkJoin, Observable } from 'rxjs';
 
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

    // called during service initialization to load all necessary data
    constructor() {
        this.loadPharmacies();
        console.log('Loading pharmacies and related data');
    }


    private loadPharmacies() :void {
        forkJoin([
            this.pharmacyRepository.loadAll(),
            this.docutrackRepository.loadAll(),
            this.ltcRepository.loadAll(),
            this.drugRepository.loadAll(),
            this.continentRepository.loadAll()
        ]).subscribe({
            next: ([pharmacies, docutrackInstances, ltcs, drugs, continents]) => {
                this.pharmacys.set(pharmacies);
                this.docutrackInstances.set(docutrackInstances);
                this.ltcs.set(ltcs);
                this.drugList.set(drugs);
                this.continentList.set(continents);
            },
            error: (error) => console.error(error),
            complete: () => console.log('All repositories loaded successfully')
        });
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