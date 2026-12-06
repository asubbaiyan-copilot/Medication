import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of, catchError } from 'rxjs';
import { APP_CONFIG } from './app-config.token';
import { PrescriptionRepository } from './features/pharmacys/services/continent-repository';
import { Prescription, Patient } from './prescription';


@Injectable({ providedIn: 'root' })
export class HttpPrescriptionRepository extends PrescriptionRepository {

  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);
  private readonly apiPatientUrl = `${this.config.apiBaseUrl}/patients`;
  private readonly apiPrescriptionUrl = `${this.config.apiBaseUrl}/prescriptions`;


    loadById(patientId: string,limit: number): Observable<Prescription[]> {
         return this.http
            .get<Prescription[]>
                (`${this.apiPrescriptionUrl}`,{
                     params: {
                         patientId: encodeURIComponent(patientId),
                         limit: limit
                     }
                    })
            .pipe(
                map((prescriptions) => prescriptions),
                catchError((error) => {
                console.error('Failed to load prescriptions', error);
                return of<Prescription[]>([]);
                })
            );
    }
    loadByPatient(patientId: string): Observable<Patient> {
        return this.http
            .get<Patient>(`${this.apiPatientUrl}/${encodeURIComponent(patientId)}`)
            .pipe(
                map((patient) => patient),
                catchError((error) => {
                console.error('Failed to load patient', error);
                return of<Patient>(null as any);
                })
            );
    }
}
