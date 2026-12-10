import { Component, inject, linkedSignal, signal } from '@angular/core';
import { PHARMACY_SERVICE } from '../features/pharmacys/services/pharmacy-services';
import { Drug } from '../features/pharmacys/domain/drug';
import { ProperCasePipe, QuantityStatusPipe } from '../pipes/drug-name-pipe';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  imports: [ProperCasePipe, QuantityStatusPipe, MatTooltipModule ],
  selector: 'app-druglisting',
  styleUrls: ['./druglisting.css'],
  templateUrl: './druglisting.html',
})
export class Druglisting {
  readonly pharmacyService = inject(PHARMACY_SERVICE);
  availableDrugs = signal<Drug[]>([]);
  selectedDrug = linkedSignal<Drug[], Drug | null>({
    source: () => this.availableDrugs(),

    computation: (drugs, previous) => {

      const previousDrug = previous?.value;

      // Keep the user's selection if it still exists
      if (
        previousDrug &&
        drugs.some(drug => drug.id === previousDrug.id)
      ) {
        return previousDrug;
      }

      // Otherwise select the first drug
      return drugs[0] ?? null;
    }
  });

  constructor() {
      
   this.pharmacyService.getAllDrugs()
      .subscribe((drugs: Drug[]) => {
        console.log(drugs);
        this.availableDrugs.set(drugs);
      }); 

  }
  selectDrug(drug: Drug): void {
    if (drug.quantity === 0) {
      return;
    }
    this.selectedDrug.set(drug);
  }
}
