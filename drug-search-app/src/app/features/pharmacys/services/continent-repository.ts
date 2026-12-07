
import { Doctor, Patient, Prescription } from "../../../prescription";
import { Continent, Country } from "../domain/continent";
import { Observable } from "rxjs";
export abstract class ContinentRepository {
  abstract loadAll(): Observable<readonly Continent[]>;
  abstract loadCountries(continentId: string): Observable<readonly Country[]>;
  abstract searchContinents(term: string): Observable<readonly Continent[]>;
}

export abstract class PrescriptionRepository {
  abstract loadById(patientId: string, limit: number): Observable<Prescription[]>;
  abstract loadByPatient(patientId: string): Observable<Patient>;
  abstract loadDoctor(doctorId: string): Observable<Doctor>;
}

  