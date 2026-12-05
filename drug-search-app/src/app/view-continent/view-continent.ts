import { Component, computed, inject, signal } from '@angular/core';
import { debounceTime, delay, distinct, distinctUntilChanged, filter, switchMap, tap, catchError, of, throwError, exhaustMap, concatMap } from 'rxjs';  
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { startWith, map } from 'rxjs';
import { Continent } from '../features/pharmacys/domain/continent';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormControl , ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { PHARMACY_SERVICE, PharmacyServices } from '../features/pharmacys/services/pharmacy-services';
import { MatButtonModule } from '@angular/material/button';
import { LoadingService } from '../services/loadingService';

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule, RouterLink, RouterLinkActive, RouterOutlet, MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule, MatProgressSpinnerModule],
  selector: 'app-view-continent',
  styleUrls: ['./view-continent.css'],
  templateUrl: './view-continent.html',
})
// Component for viewing continents with search functionality using both Angular signals and RxJs
export class ViewContinent {
  readonly route = inject(ActivatedRoute); 
  readonly pharmacyServices = inject(PHARMACY_SERVICE);
  readonly loadingService = inject(LoadingService);

  continents: readonly Continent[] = [];

  readonly isLoading = this.loadingService.isLoading;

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

 // this signal indicates whether a search is currently in progress
 isSearching = signal(false);

 // this observable filters the continents based on the search text from the RxJs search control
 readonly filteredContinents$ =
  this.searchControlRxJs.valueChanges.pipe(
    // tap is a side-effect operator that allows us to perform actions without affecting the stream itself
    tap(() => this.isSearching.set(true)),
    // startWith emits an initial value to trigger the search immediately
    startWith(''),
    debounceTime(300),
    tap(value => console.log('Search value:', value)),
    // map transforms the emitted value to its trimmed version
    map(value => value.trim().toLowerCase()),
    // distinctUntilChanged ensures that only unique consecutive search terms trigger a new search
    distinctUntilChanged(),
    switchMap(value => {
      // switchMap is used to switch to a new observable whenever the search term changes
      // calls an api to search for continents based on the search term
      return this.pharmacyServices.searchContinents(value).pipe(
        // tap is used here to log the search results for debugging purposes
        tap(results => console.log('Search results:', results)),
        // catchError handles any errors that occur during the search and returns an empty array instead
        catchError(() => of([])),
        // tap is used here to set the isSearching signal to false after the search completes
        tap(() => this.isSearching.set(false))
      );
    })
  );
}