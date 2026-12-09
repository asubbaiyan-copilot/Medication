import { Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/authjwt';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';
import { DrugCardComponent } from './components/drug-card/drug-card';
import { DrugEntryStore } from './state/drug-entry.store';
import { InOutChildSample } from '../../pharmacys/presentation/pharmacies/in-out-child-sample/in-out-child-sample';
import {RouterLink} from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [DrugCardComponent, InOutChildSample, RouterLink, MatIconModule],
  selector: 'app-drug-entry',
  styleUrls: ['./drug-entry.css'],
  templateUrl: './drug-entry.html',
})
export class DrugEntryComponent {
  readonly store = inject(DrugEntryStore);
  readonly drugs = this.store.drugs;
  readonly title = 'Drug Entry';
  readonly caption = 'Drug Management';
  childCounter: number = 0;

  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  private readonly routeId = this.route.snapshot.paramMap.get('id');
  private readonly id: string | null = this.routeId === null ? null : this.routeId;
  readonly hasRouteId = this.id !== null && ! (this.id === '');
  readonly showAllRecords = signal(!this.hasRouteId);
 
  ngOnInit(): void {
    if (!this.hasRouteId) return;
    console.log('Route ID:', this.id);
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = String(params.get('id')).trim();
        return this.store.loadDrugById(id);
      })
    ).subscribe(drug => {
      if (drug) {
        this.drugs.set([drug]);
      } 
      // else will never come because inteceptor traps 404 errors and redirects
    });
  }

 
 
  readonly filteredDrugs = computed(() => {
    const drugs = this.drugs();
    if (this.showAllRecords() || !this.hasRouteId) return drugs;
    return drugs.filter(drug => drug.id == this.id);
  });

  showAll(): void {
    this.showAllRecords.set(true);
  }

  showFiltered(): void {
    this.showAllRecords.set(false);
  }

  addDrug(): void {
    this.store.addDrug();
  }

  updateQuantity(index: number, quantity: number): void {
    this.store.updateQuantity(index, quantity);
  }

  updatePrice(index: number, price: number): void {
    this.store.updatePrice(index, price);
  }

  raisePrice(): void {
    this.store.raisePrices();
  }

  removeDrug(): void {
    this.store.removeDrug();
  }
  logout(): void {
    // Implement your logout logic here
    this.authService.logout();
    // Optionally, you can navigate to the login page after logout
     this.router.navigate(['/login']);
  }
}
