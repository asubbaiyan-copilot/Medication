import { linkedSignal, Service, signal, Signal, inject } from "@angular/core";
import { Drug } from "./features/pharmacys/domain/drug";
import { PHARMACY_SERVICE } from "./features/pharmacys/services/pharmacy-services";


// it is always at the rool level, meaning it is a singleton service available throughout the app
// This service manages the state of the currently selected dru
@Service()  
/**
 * DrugState service manages the state of the currently selected drug.
 */
export class DrugState {
    
    // 1. Private writable signal
      private readonly _drugs = signal<Drug[]>([]);
      private readonly pharmacyService = inject(PHARMACY_SERVICE);

    // 2. public readonly signal
       readonly drugs: Signal<Drug[]> = this._drugs.asReadonly();
    // 3. Methods to update and read the state

    loadDrugs() {
      
        this.pharmacyService
            .getAllDrugs()
            .subscribe((drugs: Drug[]) => {
                this._drugs.set(drugs);
            }); 
        }
  readonly selectedDrug = linkedSignal<Drug[], Drug | null>({

    source: () => this._drugs(),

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
  selectDrug(drug: Drug): void {

    if (drug.quantity === 0) {
      return;
    }
    this.selectedDrug.set(drug);
  }
}
