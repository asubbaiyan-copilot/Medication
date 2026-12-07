import { InjectionToken, Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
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
  fillDate: string;
  doctorId: string;
}
export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  phone: string;
  email: string;
}

export interface IPrescriptionService {

  getPatientById(patientId: string): Observable<Patient>;

  getPrescriptionsByPatient(
    patientId: string,
    limit: number
  ): Observable<Prescription[]>;

  getDoctorById(doctorId: string): Observable<Doctor>;
}

export const RX_SERVICE =
    new InjectionToken<IPrescriptionService>(
        'RX_SERVICE'
    );
@Injectable()
export class PrescriptionService implements IPrescriptionService {

    private readonly prescriptionRepository = inject(PrescriptionRepository);


  getPatientById(patientId: string): Observable<Patient> {
    return this.prescriptionRepository.loadByPatient(patientId);
  }

  getPrescriptionsByPatient(patientId: string, limit: number = 10): Observable<Prescription[]> {
    return this.prescriptionRepository.loadById(patientId, limit);
  }

  getDoctorById(doctorId: string): Observable<Doctor> {
    return this.prescriptionRepository.loadDoctor(doctorId);
  }

}
