import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from './app-config.token';
import { PrescriptionRepository } from './features/pharmacys/services/continent-repository';
import { Prescription, Patient, Doctor } from './prescription';


@Injectable({ providedIn: 'root' })
export class HttpPrescriptionRepository extends PrescriptionRepository {

  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);
  private readonly apiPatientUrl = `${this.config.apiBaseUrl}/patients`;
  private readonly apiPrescriptionUrl = `${this.config.apiBaseUrl}/prescriptions`;


    loadById(patientId: string,limit: number): Observable<Prescription[]> {
         return this.http.get<Prescription[]>(this.apiPrescriptionUrl, {
             params: { patientId, limit }
         });
    }
    loadByPatient(patientId: string): Observable<Patient> {
        return this.http.get<Patient>(`${this.apiPatientUrl}/${encodeURIComponent(patientId)}`);
    }

    loadDoctor(doctorId: string): Observable<Doctor> {
        return this.http.get<Doctor>(`${this.config.apiBaseUrl}/doctors/${encodeURIComponent(doctorId)}`);
    }
}
