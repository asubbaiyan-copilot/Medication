import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { catchError, EMPTY, forkJoin, Observable, of, Subject, switchMap } from 'rxjs';
import { Patient, Prescription, RX_SERVICE } from '../prescription';
import { LoadingService } from '../services/loadingService';
@Component({
  imports: [
    CommonModule, FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule,
    MatIconModule, MatInputModule, MatProgressSpinnerModule, MatTableModule
  ],
  selector: 'app-template-form',
  styleUrls: ['./template-form.css'] ,
  templateUrl: './template-form.html',
})
export class TemplateForm {
  readonly rxService = inject(RX_SERVICE);
  readonly displayedColumns = ['id', 'drugId', 'quantity', 'refills'];
  readonly patient = signal<Patient | null>(null);
  readonly prescriptions = signal<Prescription[]>([]);
  readonly loadingService = inject(LoadingService);
  readonly error = signal('');
  readonly limit = signal(10);
  private readonly searches = new Subject<string | null>();
  patientId = '';
 readonly isLoading = this.loadingService.isLoading;


  constructor() {
    this.searches.pipe(
      debounceTime(300),
      switchMap(patientId => patientId === null ? EMPTY : forkJoin({
        patient: this.getPatient(patientId),
        prescriptions: this.getPrescriptions(patientId, this.limit())
      }).pipe(
        catchError((error: unknown) => {
          console.error('Patient lookup failed', error);
          this.error.set('Unable to load the patient or prescriptions. Check the patient ID and try again.');
          return of(null);
        })
      )),
      takeUntilDestroyed()
    ).subscribe(result => {
      if (result) {
        this.patient.set(result.patient);
        this.prescriptions.set(result.prescriptions);
      }
    });
  }

  search(): void {
    const patientId = this.patientId.trim();
    this.patient.set(null);
    this.prescriptions.set([]);
    if (!patientId) {
      this.searches.next(null);
      this.error.set('Enter a patient ID to search.');
      return;
    }

    this.error.set('');
    this.searches.next(patientId);
  }

  getPrescriptions(patientId: string, limit: number = 10 ): Observable<Prescription[]> {
    return this.rxService.getPrescriptionsByPatient(patientId, limit);
  }

  getPatient(patientId: string): Observable<Patient> {
    return this.rxService.getPatientById(patientId);
  }

}
