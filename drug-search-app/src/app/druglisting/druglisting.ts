import { Component, inject } from '@angular/core';
import { PHARMACY_SERVICE } from '../features/pharmacys/services/pharmacy-services';
import { Drug } from '../features/pharmacys/domain/drug';


@Component({
  imports: [],
  selector: 'app-druglisting',
  styleUrls: ['./druglisting.css'],
  templateUrl: './druglisting.html',
})
export class Druglisting {
  readonly pharmacyService = inject(PHARMACY_SERVICE);

  constructor() {
      
   this.pharmacyService.getAllDrugs()
      .subscribe((drugs: Drug[]) => {
        console.log(drugs);
      }); 

  }
}
