import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { PharmacyServices } from '../features/pharmacys/services/pharmacy-services';

@Component({
  imports: [MatCardModule, MatIconModule],
  selector: 'app-view-continent',
  styleUrls: ['./view-continent.css'],
  templateUrl: './view-continent.html',
})
export class ViewContinent {
  readonly continents = inject(PharmacyServices).continents;
}