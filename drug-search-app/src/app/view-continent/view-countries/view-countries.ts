import { Component, computed, inject, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { Continent, Country } from '../../features/pharmacys/domain/continent';

@Component({
  imports: [MatCardModule, MatListModule],
  selector: 'app-view-countries',
  styleUrls: ['./view-countries.css'],
  templateUrl: './view-countries.html',
})
export class ViewCountries {
  // Required inputs for the component
  // Comes from route:
  // path: ':continentId'
  readonly continentId =  input.required<string>();

  // Comes from:
  // resolve: { countries: countriesResolver }
  readonly countries = input.required<readonly Country[]>();

  // Optional if you also bind/provide continents
  readonly continents =
    input.required<readonly Continent[]>();
  
  readonly continentName = computed(() => {
    const continent = this.continents().find(c => c.id === this.continentId());
    return continent ? continent.name : '';
  });

}
