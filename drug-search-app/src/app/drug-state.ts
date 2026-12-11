import { linkedSignal, Service, signal, Signal, inject, computed } from "@angular/core";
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
      private readonly _loading = signal<boolean>(false);
      private readonly _error = signal<string | null>(null);
      private readonly _searchTerm = signal('');
    

      private readonly pharmacyService = inject(PHARMACY_SERVICE);
  


    // 2. public readonly signal
       readonly drugs: Signal<Drug[]> = this._drugs.asReadonly();
       readonly loading: Signal<boolean> = this._loading.asReadonly();
       readonly error: Signal<string | null> = this._error.asReadonly();
       readonly searchTerm: Signal<string> = this._searchTerm.asReadonly();

       // Compute segment 
       readonly totalDrugs = computed(() => this._drugs().length);
       // Compute low stock drugs (quantity > 0 and <= 10)
       readonly lowStockDrugs = computed(() => 
           this._drugs().filter(drug => drug.quantity > 0 && drug.quantity <= 10) 
       );
       // Compute out of stock drugs (quantity === 0)
       readonly outOfStockDrugs = computed(() => 
           this._drugs().filter(drug => drug.quantity === 0)
       );
       //visibleDrugs signal returns the list of drugs that match the current search term
       readonly visibleDrugs = computed(() => {
          const filteredDrugs = this.filteredDrugs();
          return filteredDrugs;
       });

       readonly filteredDrugs = computed(() => {
          const term = this._searchTerm().toLowerCase();
          if(!term) {
              return this._drugs();
          }
          return this._drugs().filter(drug => 
               drug.name.toLowerCase().includes(term)
           );
       });


    // 3. Methods to update and read the state

    loadDrugs() {
        this._loading.set(true);
        this._error.set(null);
        this.pharmacyService
           .getAllDrugs()
            .subscribe({ next: (drugs: Drug[]) => {
                this._drugs.set(drugs);
                this._loading.set(false);
            }, error: (error: any) => {
                this._error.set(error.message || 'Failed to load drugs');
                this._loading.set(false);
            }, complete: () => {
                this._loading.set(false);
            }
          });
        }
  readonly selectedDrug = linkedSignal<Drug[], Drug | null>({

    source: () => this._drugs(),

    computation: (drugs, previous) => {

      const previousDrug = previous?.value;

      // Keep the user's selection if it still exists
      if (
        previousDrug &&
        previousDrug.quantity > 0 &&
        drugs.some(drug => 
                drug.id === previousDrug.id 
                && drug.quantity > 0 )
      ) {
        return previousDrug;
      }

      // Otherwise select the first drug
      return drugs.find(drug => drug.quantity > 0) ?? null;
    }
  });
  selectDrug(drug: Drug): void {

    if (drug.quantity === 0) {
      return;
    }
    this.selectedDrug.set(drug);
  }
  setSearchTerm(term: string): void {
    this._searchTerm.set(term);
  }
  readonly selectedDrugTooltip = computed(() => {
  const drug = this.selectedDrug();

  if (!drug) {
    return '';
  }

  if (drug.quantity === 0) {
    return 'Cannot select: medication is out of stock';
  }

  if (drug.quantity < 10) {
    return 'Low stock';
  }

  if (drug.quantity > 100) {
    return 'High stock';
  }

  return 'Available';
});


readonly selectedDrugName = computed(() =>
  this.selectedDrug()?.name ?? 'None'
);
}
