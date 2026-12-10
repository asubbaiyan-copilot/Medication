import { Component, inject } from '@angular/core';
import { DrugState } from '../drug-state';
import { Drug } from '../features/pharmacys/domain/drug';
import { ProperCasePipe, QuantityStatusPipe } from '../pipes/drug-name-pipe';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  imports: [ProperCasePipe, QuantityStatusPipe, MatTooltipModule ],
  selector: 'app-druglisting',
  styleUrls: ['./druglisting.css'],
  templateUrl: './druglisting.html',
})
// Druglisting component displays the list of available drugs and manages the selection of a drug.
export class Druglisting {

  // Displays the currently selected drug from the drug state
  readonly drugState = inject(DrugState);
  // Signal for the list of available drugs
  availableDrugs = this.drugState.drugs;
  selectedDrug = this.drugState.selectedDrug;

constructor() {
  this.drugState.loadDrugs();
}
  selectDrug(drug: Drug): void {
    this.drugState.selectDrug(drug);
  }
}
