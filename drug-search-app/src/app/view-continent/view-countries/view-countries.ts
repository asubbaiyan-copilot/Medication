import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
  private readonly route = inject(ActivatedRoute);
  private readonly continents = this.route.parent!.snapshot.data['continents'] as readonly Continent[];

  readonly countries = this.route.snapshot.data['countries'] as readonly Country[];

  readonly continentId = this.route.snapshot.paramMap.get('continentId');

  readonly continentName = this.continents.find((c) => c.id === this.continentId)?.name ?? '';
}
