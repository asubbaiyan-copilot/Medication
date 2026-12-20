import { Component, computed, linkedSignal, signal } from '@angular/core';



type OrderType = 'delivery' | 'pickup' | 'none';
type Shipping = 'linked delivery address' | 'linking Pickup location' | 'standard' | 'none';

@Component({
  imports: [],
  selector: 'app-state-learn',
  styleUrls: ['./state-learn.css'],
  templateUrl: './state-learn.html',
})

export class StateLearn {
 
  readonly orderType = signal<OrderType>('delivery');
  readonly cshipping = computed(() => {
    return this.shipping();
  });

  readonly dShipping = computed(() => {
    return this.cshipping();
  });
  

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
  }
}
