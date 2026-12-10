import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'properCase',
})
export class ProperCasePipe implements PipeTransform {
   transform(value: string): string {
     if (!value) {
       return '';
     }
     return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
   }
}

@Pipe({
  name: 'quantityStatusPipe',
})

export class QuantityStatusPipe implements PipeTransform {
transform(quantity: number): string {
  if (quantity === 0) {
    return 'Out of Stock';
  }

  if (quantity < 10) {
    return 'Low';
  }

  if (quantity > 100) {
    return 'High';
  }

  return 'Normal';
}
}