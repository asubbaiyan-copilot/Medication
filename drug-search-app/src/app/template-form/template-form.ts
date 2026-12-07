import {
  Component,
  computed,
  inject,
  signal,
  ViewChild
} from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule , DecimalPipe} from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  catchError,
  debounceTime,
  EMPTY,
  forkJoin,
  map,
  Observable,
  of,
  Subject,
  switchMap,
  tap
} from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';
import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';
import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import {
  Doctor,
  Patient,
  Prescription,
  RX_SERVICE
} from '../prescription';

import { LoadingService } from '../services/loadingService';

import {
  PHARMACY_SERVICE
} from '../features/pharmacys/services/pharmacy-services';

import type {
  Drug
} from '../features/pharmacys/domain/drug';
import { MatTooltip, MatTooltipModule } from '@angular/material/tooltip';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';


interface PrescriptionRow extends Prescription {
  drugName: string;
}


@Component({
  selector: 'app-template-form',

  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    DecimalPipe,
    MatTooltipModule
  ],

  styleUrls: ['./template-form.css'],
  templateUrl: './template-form.html',
})
export class TemplateForm {

  readonly rxService = inject(RX_SERVICE);
  readonly pharmacyService = inject(PHARMACY_SERVICE);
  readonly loadingService = inject(LoadingService);

  readonly displayedColumns = [
    'id',
    'drugName',
    'quantity',
    'refills',
    'fillDate',
    'Doctor'
  ];

  readonly patient = signal<Patient | null>(null);

  readonly prescriptions = signal<Prescription[]>([]);

  readonly tableData =
    new MatTableDataSource<PrescriptionRow>([]);

  readonly error = signal('');

  readonly limit = signal(10);

  readonly isLoading = this.loadingService.isLoading;

  private readonly searches =
    new Subject<string | null>();

  doctors = signal<Doctor[]>([]);

  doctorMap = computed(() => {
  return new Map(
    this.doctors().map(doctor => [
      doctor.id,
      `${doctor.firstName} ${doctor.lastName}`
    ])
  );
});
  patientId = '';

  maxQuantity = computed(() => Math.max(...this.prescriptions().map(p => p.quantity || 0)));
  minQuantity = computed(() => Math.min(...this.prescriptions().map(p => p.quantity || 0)));

  getDrugTooltip(prescription: PrescriptionRow): string {
    if (!prescription) {
      return '';
    }
    if(prescription.quantity == this.maxQuantity())
      return `${prescription.drugName} (Quantity: ${prescription.quantity || 0}) - Max ${prescription.fillDate}`;

    if(prescription.quantity == this.minQuantity())
      return `${prescription.drugName} (Quantity: ${prescription.quantity || 0}) - Min ${prescription.fillDate}`;

    return ``;
  }
 
  getDoctorNamex(prescription: PrescriptionRow): Observable<string> {
    if (!prescription) {
      return of('Not Available');
    }

    return this.rxService.getDoctorById(prescription.doctorId).pipe(
      tap(doctor => console.log(doctor)),
      map(doctor => {
        if (doctor) {
          return `${doctor.firstName} ${doctor.lastName}`;
        }
        return 'Not Available';
      }),
      catchError(() => of('Not Available'))
    );
  }
  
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

      // -----------------------------------------
      // STEP 1
      // Load patient and prescriptions together
      // -----------------------------------------
      switchMap(patientId => {

        if (patientId === null) {
          return EMPTY;
        }

        return forkJoin({

          patient:
            this.getPatient(patientId),

          prescriptions:
            this.getPrescriptions(
              patientId,
              this.limit()
            )
        });
      }),
      tap(({ patient, prescriptions }) => {
         console.log('Loaded patient and prescriptions:', patient, prescriptions);
      }),

      // -----------------------------------------
      // STEP 2
      // Prescriptions contain drugId.
      // Now load the drugs.
      // -----------------------------------------
      switchMap(({ patient, prescriptions }) => {

        const drugIds = [
          ...new Set(
            prescriptions.map(
              prescription => prescription.drugId
            )
          )
        ];


        // No prescriptions / drugs
        if (drugIds.length === 0) {

          return of({
            patient,
            prescriptions,
            drugs: [] as Drug[]
          });
        }


        // Fetch every unique drug
        return forkJoin(

          drugIds.map(drugId =>

            this.getDrugsById(drugId).pipe(

              catchError(error => {

                console.error(
                  `Unable to load drug ${drugId}`,
                  error
                );

                return of(null);
              })

            )
          )

        ).pipe(

          map(drugs => ({
            patient,
            prescriptions,
            drugs
          }))

        );
      }),


      // -----------------------------------------
      // Handle patient/prescription errors
      // -----------------------------------------
      catchError(error => {

        console.error(
          'Patient lookup failed',
          error
        );

        this.error.set(
          'Unable to load the patient or prescriptions. ' +
          'Check the patient ID and try again.'
        );

        return EMPTY;
      }),


      takeUntilDestroyed()

    )

    // -----------------------------------------
    // STEP 3
    // Everything is loaded.
    // Update the UI.
    // -----------------------------------------
    .subscribe(({ patient, prescriptions, drugs }) => {

      this.patient.set(patient);

      this.prescriptions.set(prescriptions);


      // drugId -> drugName
      const drugNames = new Map(

        drugs
          .filter(
            (drug): drug is Drug =>
              drug !== null
          )
          .map(drug => [
            String(drug.id),
            drug.name
          ])

      );


      // Stitch prescription + drug together
      this.tableData.data =
        prescriptions.map(prescription => ({

          ...prescription,

          drugName:
            drugNames.get(String(prescription.drugId))
            ?? prescription.drugId

        }));

    });
  } // constructor ends


  search(): void {

    const patientId =
      this.patientId.trim();

    this.patient.set(null);

    this.prescriptions.set([]);

    this.tableData.data = [];

    this.tableData.filter = '';


    if (!patientId) {

      this.searches.next(null);

      this.error.set(
        'Enter a patient ID to search.'
      );

      return;
    }


    this.error.set('');

    this.searches.next(patientId);
  } // search()


  applyFilter(value: string): void {

    this.tableData.filter =
      value.trim().toLowerCase();

    this.tableData.paginator?.firstPage();
  }


  getPrescriptions(
    patientId: string,
    limit: number = 10
  ): Observable<Prescription[]> {

    return this.rxService
      .getPrescriptionsByPatient(
        patientId,
        limit
      );
  }


  getPatient(
    patientId: string
  ): Observable<Patient> {

    return this.rxService
      .getPatientById(patientId);
  }


  getDrugsById(
    id: string
  ): Observable<Drug> {

    return this.pharmacyService
      .getDrugsById(id);
  }

}