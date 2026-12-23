import { Component, DestroyRef, inject, type OnInit } from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { DrugState } from '../drug-state';
import type { Drug } from '../features/pharmacys/domain/drug';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard implements OnInit {
  readonly drugState = inject(DrugState);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  selectedDrug: Drug | null = null;
  editing = false;
  adding = false;
  message = '';

  readonly drugForm = this.fb.group({
    id: this.fb.nonNullable.control(''),
    name: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
    ]),
    dose: this.fb.control<number | null>(null, Validators.required),
    shape: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
    ]),
    dosage: this.fb.control<number | null>(null, Validators.required),
    price: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0),
    ]),
    quantity: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.pattern(/^\d+$/),
    ]),
    frequency: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
    ]),
  });

  ngOnInit(): void {
    if (!this.drugState.loading() && this.drugState.totalDrugs() === 0) {
      this.drugState.loadDrugs(this.destroyRef);
    }
  }

  searchDrug(rawId: string): void {
    if (this.editing) return;

    const id = rawId.trim();
    if (!id) {
      this.message = 'Enter a drug ID.';
      return;
    }

    if (this.drugState.loading()) {
      this.message = 'Drugs are still loading. Try again in a moment.';
      return;
    }

    const error = this.drugState.error();
    if (error !== null) {
      this.message = error;
      return;
    }

    this.selectedDrug = this.drugState.GetDrugById(id);
    if (!this.selectedDrug) {
      this.drugForm.reset();
      this.message = `No drug found for ID ${id}.`;
      return;
    }

    this.drugForm.reset(this.selectedDrug);
    this.message = `Found ${this.selectedDrug.name}.`;
  }

  startEdit(): void {
    if (!this.selectedDrug) return;
    this.editing = true;
    this.message = '';
  }

  cancelEdit(): void {
    console.log('Cancelling edit');
    if (!this.selectedDrug) return;

    this.drugForm.reset(this.selectedDrug);
    this.editing = false;
    this.message = 'Changes discarded.';
  }

  saveDrug(): void {
 
    if (!this.editing) return;

    const { name, dose, shape, dosage, price, quantity, frequency } =
      this.drugForm.getRawValue();

    if (
      this.drugForm.invalid ||
      dose === null ||
      dosage === null ||
      price === null ||
      quantity === null
    ) {
      this.drugForm.markAllAsTouched();
      this.message = 'Correct the invalid fields before saving.';
      return;
    }

    const updated: Drug = {
      id: this.adding ? this.drugForm.get('id')?.value ?? '' : this.selectedDrug?.id ?? '',
      name: name.trim(),
      dose,
      shape: shape.trim(),
      dosage,
      price,
      quantity,
      frequency: frequency.trim(),
    };

    if (this.adding) {
      this.drugState.addDrug(updated);
    }
    else if (!this.adding) {
       
      if (!this.drugState.updateDrug(updated)) {
        this.message = `Drug ${updated.id} is no longer in the list.`;
        return;
      }
    }

    this.selectedDrug = updated;
    this.drugForm.reset(updated);
    this.editing = false;
    this.message = `${this.adding ? 'Added' : 'Updated'} ${updated.name} for this session.`;
    this.adding = false;
  }
  startAdd(): void {
   if (this.editing || this.drugState.loading()) return;
      this.drugForm.reset();
      this.adding = true;
      this.editing = true;
      this.message = '';
  }
}
