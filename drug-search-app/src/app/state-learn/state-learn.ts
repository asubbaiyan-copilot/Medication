import { Component, computed, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AppNameInput } from '../app-name-input/app-name-input';
import { AppWeatherConverter } from '../app-weather-converter/app-weather-converter';
import { AppInout } from '../app-inout/app-inout';
import { MatButtonToggle } from '@angular/material/button-toggle';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { DrugState } from '../drug-state';



type OrderType = 'delivery' | 'pickup' | 'none';
type Shipping = 'linked delivery address' | 'linking Pickup location' | 'standard' | 'none';

@Component({
  imports: [FormsModule, MatFormFieldModule, MatInputModule, AppNameInput, AppWeatherConverter, AppInout, MatButtonToggle, MatButtonToggleModule],
  selector: 'app-state-learn',
  styleUrls: ['./state-learn.css'],
  templateUrl: './state-learn.html',
})

export class StateLearn {
  private readonly destroyRef!: DestroyRef;

  readonly drugState = inject(DrugState)

  firstName = signal('');
  lastName = signal('');
  fahrenheit = signal(32);
  stateCheck = signal('');

  readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`); 
 
  readonly complexName = linkedSignal({
    source: () => {
      return ({
        first: this.firstName(),
        last: this.lastName()
      });
    },
    computation: ({first, last }) => `${first} ${last}`
  });

  readonly orderType = signal<OrderType>('delivery');
  readonly cshipping = computed(() => {
    return this.shipping();
  });

  readonly dShipping = computed(() => {
    return this.cshipping();
  });
  
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.destroyRef.onDestroy(() => console.log('Drug listing destroyed'));
    this.drugState.loadDrugs(this.destroyRef);
  }

  // Linked signal is a write signal, it derives its value from the source signal but can also be explicitly set.
// this means, it can monitor ordertye for changes and string to set values explicitly
// In this case, shipping will automatically update based on orderType, but can also be manually set.
  readonly shipping = linkedSignal<OrderType, string>({
    source: this.orderType,
    computation: (orderType) => {
      return orderType === 'delivery' ? 'linked delivery address' : 'linking Pickup location';
    }
  });


  setOrderType(type: 'delivery' | 'pickup' | 'none') :void {
    this.orderType.set(type);
  }
  setShipping(value: string) :void {
    this.shipping.set(value);
    this.firstName.set('Firstname set here and updated');
  }

  loadDrugState() : number {
    const drugs =  this.drugState.drugs;
    console.log(drugs());
    return drugs().length;
  }
}
