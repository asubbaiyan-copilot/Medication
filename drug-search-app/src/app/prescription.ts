import { InjectionToken, Service, inject } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { PrescriptionRepository } from './features/pharmacys/services/continent-repository';


export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
}

export interface Prescription {
  id: string;
  patientId: string;
  drugId: string;
  quantity: number;
  refills: number;
}
export interface IPrescriptionService {

  getPatientById(patientId: string): Observable<Patient>;

  getPrescriptionsByPatient(
    patientId: string
  ): Observable<Prescription[]>;

}

export const RX_SERVICE =
    new InjectionToken<IPrescriptionService>(
        'RX_SERVICE'
    );
@Service()
export class PrescriptionService implements IPrescriptionService {

    private readonly prescriptionRepository = inject(PrescriptionRepository);


  getPatientById(patientId: string): Observable<Patient> {
    return this.prescriptionRepository.loadByPatient(patientId);
  }

  getPrescriptionsByPatient(patientId: string): Observable<Prescription[]> {
    return this.prescriptionRepository.loadById(patientId, 10);
  }



}
