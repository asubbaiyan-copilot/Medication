import { Component, DestroyRef, inject } from '@angular/core';
import { DrugState } from '../drug-state';
import { Drug } from '../features/pharmacys/domain/drug';
import { ProperCasePipe, QuantityStatusPipe } from '../pipes/drug-name-pipe';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [ProperCasePipe, QuantityStatusPipe, MatTooltipModule, MatInputModule ],
  selector: 'app-druglisting',
  styleUrls: ['./druglisting.css'],
  templateUrl: './druglisting.html',
})
// Druglisting component displays the list of available drugs and manages the selection of a drug.
export class Druglisting {

  // Displays the currently selected drug from the drug state
  readonly drugState = inject(DrugState);
  // Signal for the list of available drugs
  readonly availableDrugs = this.drugState.drugs;
  readonly selectedDrug = this.drugState.selectedDrug;

  // Signal for the loading state
  readonly loading = this.drugState.loading;
  // Signal for the error state
  readonly error = this.drugState.error;
  // Signals for computed drug statistics
  readonly totalDrugs = this.drugState.totalDrugs;
  readonly lowStockDrugs = this.drugState.lowStockDrugs;
  readonly outOfStockDrugs = this.drugState.outOfStockDrugs;
  readonly visibleDrugs = this.drugState.visibleDrugs;

  // Signal for the search term
  readonly filteredDrugs = this.drugState.filteredDrugs;
  readonly selectedDrugTooltip = this.drugState.selectedDrugTooltip;

  private readonly destroyRef = inject(DestroyRef);
  
constructor() {
  this.destroyRef.onDestroy(() => {
    console.log('Druglisting component destroyed');
  });
  this.drugState.loadDrugs(this.destroyRef);
}
  selectDrug(drug: Drug): void {
    this.drugState.selectDrug(drug);
  }
  onSearchTermChange(term: string): void {
    this.drugState.setSearchTerm(term);
  }
   getDrugTooltip(drug: Drug): string {

  if (drug.quantity === 0) {
    return 'Out of stock - cannot select';
  }

  if (drug.quantity < 10) {
    return 'Low stock';
  }

  if (drug.quantity > 100) {
    return 'High stock';
  }

  return 'Available';
}
}
