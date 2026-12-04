import { Component, computed, inject, signal } from '@angular/core';
import { debounceTime, distinct, distinctUntilChanged, filter, switchMap } from 'rxjs';  
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { startWith, map } from 'rxjs';
import { Continent } from '../features/pharmacys/domain/continent';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormControl , ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { PharmacyServices } from '../features/pharmacys/services/pharmacy-services';

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule, RouterLink, RouterLinkActive, RouterOutlet, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  selector: 'app-view-continent',
  styleUrls: ['./view-continent.css'],
  templateUrl: './view-continent.html',
})
export class ViewContinent {
  readonly route = inject(ActivatedRoute); 
  readonly pharmacyServices = inject(PharmacyServices);
  
  continents: readonly Continent[] = [];

  readonly searchControl = new FormControl('', {
    nonNullable: true
  });
  readonly searchControlRxJs = new FormControl('', {
    nonNullable: true
  });
  readonly activeSearch = signal<'signal' | 'rxjs'>('signal');

 constructor() {
   this.continents = this.route.snapshot.data['continents'] as readonly Continent[];
}

// this converts the searchControl's valueChanges observable into a signal that can be used reactively in the template
// the initial value of the signal is set to an empty string
readonly searchText = toSignal( 
    this.searchControl.valueChanges,
    { initialValue: '' }
);

// this computed signal filters the continents based on the search text
// computed signals are used to derive reactive values based on other signals
 readonly filteredContinents = computed(() => {
   const searchTerm = this.searchText().trim().toLowerCase();
   return this.continents.filter(continent =>
     continent.name.toLowerCase().startsWith(searchTerm)
   );
 });  

 readonly filteredContinents$ =
  this.searchControlRxJs.valueChanges.pipe(
    debounceTime(300),
    map(value => value.trim()),
    distinctUntilChanged(),
    switchMap(value =>
      this.pharmacyServices.searchContinents(value)
      )
    );
}