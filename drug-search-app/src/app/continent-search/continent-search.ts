import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  startWith
} from 'rxjs';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

interface Continent {
  name: string;
  countries: string[];
}

@Component({
  selector: 'app-continent-search',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './continent-search.html',
  styleUrls: ['./continent-search.css']
})
export class ContinentSearch {

  readonly searchControl = new FormControl('', {
    nonNullable: true
  });

  readonly countryControl = new FormControl('', {
    nonNullable: true
  });

  readonly continents: Continent[] = [
    {
      name: 'Asia',
      countries: ['India', 'China', 'Japan','South Korea', 'Thailand']
    },
    {
      name: 'Europe',
      countries: ['France', 'Germany', 'Italy', 'Spain', 'Portugal','Greece']
    },
    {
      name: 'North America',
      countries: ['USA', 'Canada', 'Mexico', 'Cuba', 'Jamaica']
    }
  ];

  readonly search$ = this.searchControl.valueChanges.pipe(
    startWith(''),
    debounceTime(300),
    map(value => value.trim().toLowerCase()),
    distinctUntilChanged()
  );

  readonly country$ = this.countryControl.valueChanges.pipe(
    startWith(''),
    map(value => value.trim().toLowerCase()),
    distinctUntilChanged()
  );

  readonly filteredContinents$ = combineLatest([
    this.search$,
    this.country$
  ]).pipe(
    map(([searchTerm, countryTerm]) => {
      return this.continents.filter(continent => {

        const matchesSearchTerm =
          continent.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCountry =
          !countryTerm ||
          continent.countries.some(country =>
            country
              .toLowerCase()
              .includes(countryTerm)
          );
          
        return matchesSearchTerm && matchesCountry;
      });
    })
  );
}