import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { Continent, Country } from '../../features/pharmacys/domain/continent';
import { map } from 'rxjs/internal/operators/map';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [MatCardModule, MatListModule],
  selector: 'app-view-countries',
  styleUrls: ['./view-countries.css'],
  templateUrl: './view-countries.html',
})
export class ViewCountries {
  private readonly route = inject(ActivatedRoute);
  private readonly continents = this.route.parent!.snapshot.data['continents'] as readonly Continent[];

readonly continentId = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('continentId'))
    )
  );  

  readonly countries = computed(() =>
    this.continents.find(c => c.id === this.continentId())?.countries ?? []
  );

 readonly continentName = computed(() =>
  this.continents.find(c => c.id === this.continentId())?.name ?? ''
);
}
