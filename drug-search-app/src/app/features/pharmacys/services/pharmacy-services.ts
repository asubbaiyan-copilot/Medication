import { inject, Injectable, Signal, signal, InjectionToken } from '@angular/core';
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
import { catchError, forkJoin, from, Observable, of } from 'rxjs';

export interface IPharmacyServices {
    readonly pharmacies: Signal<readonly Pharmacy[]>;
    readonly docutrackInstancesList: Signal<readonly DocutrackInstance[]>;
    readonly ltcInstances: Signal<readonly LtcInstance[]>;
    readonly drugs: Signal<readonly Drug[]>;
    readonly continents: Signal<readonly Continent[]>;

    getContinents(): Observable<readonly Continent[]>;
    getCountries(continentId: string): Observable<readonly Country[]>;
    searchContinents(term: string): Observable<readonly Continent[]>;
    getDrugsById(id: string): Observable<Drug>;
    getAllDrugs(): Observable<Drug[]>;
}

export const PHARMACY_SERVICE =
    new InjectionToken<IPharmacyServices>(
        'PHARMACY_SERVICE'
    );  


@Injectable({ providedIn: 'root' }) 
export class PharmacyServices implements IPharmacyServices {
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
            from(this.pharmacyRepository.loadAll()).pipe(
                catchError((error) => {
                    console.error('Failed to load pharmacies', error);
                    return of<readonly Pharmacy[]>([]);
                })
            ),
            from(this.docutrackRepository.loadAll()).pipe(
                catchError((error) => {
                    console.error('Failed to load Docutrack instances', error);
                    return of<readonly DocutrackInstance[]>([]);
                })
            ),
            from(this.ltcRepository.loadAll()).pipe(
                catchError((error) => {
                    console.error('Failed to load LTC instances', error);
                    return of<readonly LtcInstance[]>([]);
                })
            ),
            from(this.drugRepository.loadAll()).pipe(
                catchError((error) => {
                    console.error('Failed to load drugs', error);
                    return of<readonly Drug[]>([]);
                })
            ),
            from(this.continentRepository.loadAll()).pipe(
                catchError((error) => {
                    console.error('Failed to load continents', error);
                    return of<readonly Continent[]>([]);
                })
            )
        ]).subscribe({
            next: ([pharmacies, docutrackInstances, ltcs, drugs, continents]) => {
                this.pharmacys.set(pharmacies);
                this.docutrackInstances.set(docutrackInstances);
                this.ltcs.set(ltcs);
                this.drugList.set(drugs);
                this.continentList.set(continents);
            },
            complete: () => console.log('All repositories loaded successfully')
        });
    }

    getContinents(): Observable<readonly Continent[]> {
        return this.continentRepository.loadAll();
    }

    getCountries(continentId: string): Observable<readonly Country[]> {
        return this.continentRepository.loadCountries(continentId);
    }
    searchContinents(term: string): Observable<readonly Continent[]> {
        return this.continentRepository.searchContinents(term);
    }

    getDrugsById(id: string): Observable<Drug> {
        return this.drugRepository.getDrugs(id);
    }
    getAllDrugs(): Observable<Drug[]> {
        return this.drugRepository.getAllDrugs();
    } 
    
}