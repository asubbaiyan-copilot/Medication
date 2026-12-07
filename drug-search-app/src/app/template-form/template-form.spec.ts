import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { Patient, Prescription, RX_SERVICE } from '../prescription';
import { TemplateForm } from './template-form';
import { PHARMACY_SERVICE } from '../features/pharmacys/services/pharmacy-services';

describe('TemplateForm', () => {
  let fixture: ComponentFixture<TemplateForm>;
  let component: TemplateForm;
  const patient: Patient = { id: '42', firstName: 'Alex', lastName: 'Smith', age: 45 };
  const prescription: Prescription = {
    id: '10',
    patientId: '42',
    drugId: '9',
    quantity: 30,
    refills: 2,
    fillDate: '2025-06-15',
    doctorId: '1',
  };
  const rxService = {
    getPatientById: vi.fn(),
    getPrescriptionsByPatient: vi.fn(),
  };
  const pharmacyService = {
    getDrugsById: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    await TestBed.configureTestingModule({
      imports: [TemplateForm],
      providers: [
        { provide: RX_SERVICE, useValue: rxService },
        { provide: PHARMACY_SERVICE, useValue: pharmacyService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(TemplateForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('searches by trimmed patient ID and renders the patient and prescriptions', async () => {
    const patientResponse = new Subject<Patient>();
    const prescriptionsResponse = new Subject<Prescription[]>();
    rxService.getPatientById.mockReturnValue(patientResponse);
    rxService.getPrescriptionsByPatient.mockReturnValue(prescriptionsResponse);
    pharmacyService.getDrugsById.mockReturnValue(of({ id: '9', name: 'Amoxicillin' }));

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = ' 42 ';
    input.dispatchEvent(new Event('input'));
    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(rxService.getPatientById).toHaveBeenCalledWith('42');
    expect(rxService.getPrescriptionsByPatient).toHaveBeenCalledWith('42', 10);
    expect(fixture.nativeElement.textContent).toContain('Looking up');

    patientResponse.next(patient);
    patientResponse.complete();
    prescriptionsResponse.next([prescription]);
    prescriptionsResponse.complete();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Alex Smith');
    expect(fixture.nativeElement.textContent).toContain('45 years');
    const cells = Array.from(fixture.nativeElement.querySelectorAll('td') as NodeListOf<HTMLElement>)
      .map(cell => cell.textContent?.trim());
    expect(cells).toEqual(['10', 'Amoxicillin', '30', '2']);
  });

  it('shows an empty state when the patient has no prescriptions', () => {
    rxService.getPatientById.mockReturnValue(of(patient));
    rxService.getPrescriptionsByPatient.mockReturnValue(of([]));
    component.patientId = '42';
    component.search();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No prescriptions found for this patient.');
  });

  it('reports errors and allows a subsequent lookup', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    rxService.getPatientById
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 404 })))
      .mockReturnValueOnce(of(patient));
    rxService.getPrescriptionsByPatient.mockReturnValue(of([]));

    component.patientId = 'missing';
    component.search();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain('Unable to load the patient or prescriptions');
    expect(component.loading()).toBe(false);

    component.patientId = '42';
    component.search();
    fixture.detectChanges();
    expect(component.error()).toBe('');
    expect(fixture.nativeElement.textContent).toContain('Alex Smith');
    vi.restoreAllMocks();
  });

  it('ignores a previous lookup when a new one starts', () => {
    const oldPatient = new Subject<Patient>();
    const oldPrescriptions = new Subject<Prescription[]>();
    rxService.getPatientById.mockReturnValueOnce(oldPatient).mockReturnValueOnce(of(patient));
    rxService.getPrescriptionsByPatient.mockReturnValueOnce(oldPrescriptions).mockReturnValueOnce(of([]));

    component.patientId = 'old';
    component.search();
    component.patientId = '42';
    component.search();
    oldPatient.next({ ...patient, firstName: 'Old' });
    oldPatient.complete();
    oldPrescriptions.next([prescription]);
    oldPrescriptions.complete();

    expect(component.patient()?.firstName).toBe('Alex');
    expect(component.prescriptions()).toEqual([]);
  });

  it('rejects a blank ID and cancels any in-flight lookup', () => {
    const patientResponse = new Subject<Patient>();
    rxService.getPatientById.mockReturnValue(patientResponse);
    rxService.getPrescriptionsByPatient.mockReturnValue(of([]));
    component.patientId = '42';
    component.search();
    component.patientId = '   ';
    component.search();
    patientResponse.next(patient);
    patientResponse.complete();

    expect(component.patient()).toBeNull();
    expect(component.loading()).toBe(false);
    expect(component.error()).toContain('Enter a patient ID');
    expect(rxService.getPatientById).toHaveBeenCalledTimes(1);
  });
});
