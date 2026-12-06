import { Component, inject, signal, ViewChild } from '@angular/core';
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
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { catchError, EMPTY, forkJoin, map, Observable, of, Subject, switchMap } from 'rxjs';
import { Patient, Prescription, RX_SERVICE } from '../prescription';
import { LoadingService } from '../services/loadingService';
import { PHARMACY_SERVICE } from '../features/pharmacys/services/pharmacy-services';
import type { Drug } from '../features/pharmacys/domain/drug';

interface PrescriptionRow extends Prescription {
  drugName: string;
}

@Component({
  imports: [
    CommonModule, FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule,
    MatIconModule, MatInputModule, MatProgressSpinnerModule, MatTableModule,
    MatPaginatorModule, MatSortModule
  ],
  selector: 'app-template-form',
  styleUrls: ['./template-form.css'] ,
  templateUrl: './template-form.html',
})
export class TemplateForm {
  readonly rxService = inject(RX_SERVICE);
  readonly pharmacyService = inject(PHARMACY_SERVICE);
  readonly displayedColumns = ['id', 'drugName', 'quantity', 'refills'];
  readonly patient = signal<Patient | null>(null);
  readonly prescriptions = signal<Prescription[]>([]);
  readonly tableData = new MatTableDataSource<PrescriptionRow>([]);
  readonly loadingService = inject(LoadingService);
  readonly error = signal('');
  readonly limit = signal(10);
  private readonly searches = new Subject<string | null>();
  patientId = '';
  readonly isLoading = this.loadingService.isLoading;

  @ViewChild(MatPaginator)
  set paginator(paginator: MatPaginator | undefined) {
    this.tableData.paginator = paginator ?? null;
  }

  @ViewChild(MatSort)
  set sort(sort: MatSort | undefined) {
    this.tableData.sort = sort ?? null;
  }

  constructor() {
    this.searches.pipe(
      debounceTime(300),
      switchMap(patientId => patientId === null ? EMPTY : forkJoin({
        patient: this.getPatient(patientId),
        prescriptions: this.getPrescriptions(patientId, this.limit())
      }).pipe(
        switchMap(({ patient, prescriptions }) => {
          const drugIds = [...new Set(prescriptions.map(prescription => prescription.drugId))];
          const drugs = drugIds.length
            ? forkJoin(drugIds.map(id => this.getDrugsById(id).pipe(
              catchError((error: unknown) => {
                console.error(`Unable to load drug ${id}`, error);
                return of(null);
              })
            )))
            : of([]);

          return drugs.pipe(map(drugs => ({ patient, prescriptions, drugs })));
        }),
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
        const drugNames = new Map(
          result.drugs
            .filter((drug): drug is Drug => drug !== null)
            .map(drug => [drug.id, drug.name])
        );
        this.tableData.data = result.prescriptions.map(prescription => ({
          ...prescription,
          drugName: drugNames.get(prescription.drugId) ?? prescription.drugId
        }));
      }
    });
  }

  search(): void {
    const patientId = this.patientId.trim();
    this.patient.set(null);
    this.prescriptions.set([]);
    this.tableData.data = [];
    this.tableData.filter = '';
    if (!patientId) {
      this.searches.next(null);
      this.error.set('Enter a patient ID to search.');
      return;
    }

    this.error.set('');
    this.searches.next(patientId);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.tableData.filter = filterValue.trim().toLowerCase();
    this.tableData.paginator?.firstPage();
  }

  getPrescriptions(patientId: string, limit: number = 10 ): Observable<Prescription[]> {
    return this.rxService.getPrescriptionsByPatient(patientId, limit);
  }

  getPatient(patientId: string): Observable<Patient> {
    return this.rxService.getPatientById(patientId);
  }
  getDrugsById(id: string): Observable<Drug> {
    return this.pharmacyService.getDrugsById(id);
  }
}
