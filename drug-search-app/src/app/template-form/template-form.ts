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
  from,
  groupBy,
  map,
  mergeMap,
  Observable,
  of,
  pipe,
  Subject,
  switchMap,
  tap,
  toArray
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

interface PrescriptionRow extends Prescription {
  drugName: string;
  doctorName: string;
}
interface DoctorStat {
  doctorName: string;
  prescriptionCount: number;
  totalQuantity: number;
  distinctDrugCount: number;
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

  readonly doctorStats = signal<DoctorStat[]>([]);
  readonly rxService = inject(RX_SERVICE);
  readonly pharmacyService = inject(PHARMACY_SERVICE);
  readonly loadingService = inject(LoadingService);

  readonly displayedColumns = [
    'id',
    'drugName',
    'quantity',
    'refills',
    'fillDate',
    'doctorName'
  ];

  private readonly doctorCache = new Map<string, Doctor>();
  private readonly drugCache = new Map<string, Drug>();

  readonly patient = signal<Patient | null>(null);

  readonly prescriptions = signal<Prescription[]>([]);

  readonly tableData =
    new MatTableDataSource<PrescriptionRow>([]);

  readonly error = signal('');

  readonly limit = signal(10);

  readonly isLoading = this.loadingService.isLoading;

  private readonly searches =
    new Subject<string | null>();

  // Create a cache for doctor names to avoid repeated API calls
    doctorNames = new Map<number, string>();

  patientId = '';

  maxQuantity = computed(() => Math.max(...this.prescriptions().map(p => p.quantity || 0)));
  minQuantity = computed(() => Math.min(...this.prescriptions().map(p => p.quantity || 0)));
  totalQuantity = computed(() => this.prescriptions().reduce((sum, p) => sum + (p.quantity || 0), 0));

  readonly prescriptionRows = signal<PrescriptionRow[]>([]);

  totalByDoctor = computed(() => {
     return this.prescriptionRows().reduce((result, p) => {
       result[p.doctorName] = (result[p.doctorName] || 0) + (p.quantity || 0);
       return result;
     }, {} as Record<string, number>);
  });

  totalByDrug = computed(() => {
     return this.prescriptionRows().reduce((result, p) => {
       result[p.drugName] = (result[p.drugName] || 0) + (p.quantity || 0);
       return result;
     }, {} as Record<string, number>);
  });

  totalByDrugCount = computed(() => {
     return this.prescriptionRows().reduce((result, p) => {
       result[p.drugName] = (result[p.drugName] || 0) + 1;
       return result;
     }, {} as Record<string, number>);
  });
  totalByDoctorCount = computed(() => {
     return this.prescriptionRows().reduce((result, p) => {
       result[p.doctorName] = (result[p.doctorName] || 0) + 1;
       return result;
     }, {} as Record<string, number>);
  }); 

showDoctorStats(): void {

  const rows: PrescriptionRow[] = this.prescriptionRows();

  from(rows)
    .pipe(

      // Group each prescription by doctor name
      groupBy(
        (prescription: PrescriptionRow) =>
          prescription.doctorName
      ),

      // Process each doctor group
      mergeMap(group$ =>
        group$.pipe(

          // Convert this doctor's Observable back into an array
          toArray(),

          // Calculate statistics for this doctor
          map((prescriptions: PrescriptionRow[]) => ({

            doctorName: group$.key,

            prescriptionCount:
              prescriptions.length,

            totalQuantity:
              prescriptions.reduce(
                (total, prescription) =>
                  total + (prescription.quantity ?? 0),
                0
              ),

            distinctDrugCount:
              new Set(
                prescriptions.map(
                  prescription =>
                    prescription.drugName
                )
              ).size

          }))
        )
      ),

      // Convert all doctor statistics into one array
      toArray()
    )
    .subscribe(stats => {

      console.log('Doctor Statistics:', stats);
      this.doctorStats.set(stats);

    });
}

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
            patient: this.getPatient(patientId),

            prescriptions:
              this.getPrescriptions(
                patientId,
                this.limit()
              )
          }).pipe(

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
            })

          );
        }),


      // Doctor Name 
      switchMap(({ patient, prescriptions }) => {
        const doctorIds = [
          ...new Set(
            prescriptions.map(
              prescription => prescription.doctorId
            )
          )
        ];

        return forkJoin(
          doctorIds.map(doctorId =>
            this.getDoctorById(doctorId).pipe(
              catchError(error => {
                console.error(
                  `Unable to load doctor ${doctorId}`,
                  error
                );
                return of(null);
              })
            )
          )
        ).pipe(
          map(doctors => ({
            patient,
            prescriptions,
            doctors
          }))
        );
      }),
      // -----------------------------------------
      // STEP 2
      // Prescriptions contain drugId.
      // Now load the drugs.
      // -----------------------------------------
      switchMap(({ patient, prescriptions,doctors }) => {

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
            drugs: [] as Drug[],
            doctors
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
            drugs,
            doctors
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

      // -----------------------------------------
      // STEP 3
      // Map drugs and doctors to names for display.
      // -----------------------------------------
        map(({ patient, prescriptions, drugs, doctors }) => {

          // Map drug IDs and doctor IDs to their respective names for display.
          const drugNames = new Map<string, string>();

          drugs.forEach(drug => {
            if (drug) {
              drugNames.set(
                String(drug.id),
                drug.name
              );
            }
          });

          // Map doctor IDs to their respective names for display.
          const doctorNames = new Map<string, string>();
          doctors.forEach(doctor => {
            if (doctor) {
              doctorNames.set(
                String(doctor.id),
                `${doctor.firstName} ${doctor.lastName}`
              );
            }
          });
          // Stitch together prescription rows with drug and doctor names.
          const rows: PrescriptionRow[] =
            prescriptions.map(prescription => ({
              ...prescription,

              drugName:
                drugNames.get(String(prescription.drugId))
                ?? String(prescription.drugId),

              doctorName:
                doctorNames.get(String(prescription.doctorId))
                ?? String(prescription.doctorId)
            }));

          return {
            patient,
            prescriptions,
            rows
          };
        }),
      takeUntilDestroyed(),

    )

    // -----------------------------------------
    // STEP 3
    // Everything is loaded.
    // Update the UI.
    // -----------------------------------------
    .subscribe(({ patient, prescriptions, rows }) => {

      this.patient.set(patient);

      this.prescriptions.set(prescriptions);

      this.tableData.data = rows;

      this.prescriptionRows.set(rows);
      this.showDoctorStats();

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
    const cachedDrug = this.drugCache.get(String(id));
    if (cachedDrug) {
      return of(cachedDrug);
    }
    return this.pharmacyService
      .getDrugsById(id)
      .pipe(
        tap(drug => this.drugCache.set(String(id), drug))
      );
  }
  getDoctorById(
    id: string
  ): Observable<Doctor> {

    const cachedDoctor = this.doctorCache.get(String(id));
    if (cachedDoctor) {
      return of(cachedDoctor);
    }
    return this.rxService
      .getDoctorById(id)
      .pipe(
        tap(doctor => this.doctorCache.set(String(id), doctor))
      );
  }
}