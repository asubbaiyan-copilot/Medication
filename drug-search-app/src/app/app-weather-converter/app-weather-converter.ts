import { Component, signal, computed, linkedSignal, model, effect, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';


@Component({
  imports: [CommonModule, FormsModule, MatButtonToggleModule ],
  selector: 'app-app-weather-converter',
  styleUrls: ['./app-weather-converter.css'],
  templateUrl: './app-weather-converter.html',
})
export class AppWeatherConverter {

  constructor() {
    effect(() => {
      console.log(`Temperature: ${this.displayTemperature()}`);
    });
    effect(() => {
      console.log(`Unit: ${this.unit()}`);
    });
    effect(() => {
      console.log(`Celsius: ${this.celsius()}`);
    });
  }

  
  readonly DrugId = input();
  readonly value = model(0);
  readonly unit = signal<'C' | 'F'>('C');

  readonly celsius = linkedSignal({
    source: () => this.value(),
    computation: f => (f - 32) * 5/9
  });

  toggleUnit() {
    this.unit.set(this.unit() === 'C' ? 'F' : 'C');
  }

  setCelsius(value: number) {
     this.setFahrenheit((value * 9/5) + 32);
  }
  setFahrenheit(value: number) {
    this.value.set(value);
  }
  readonly displayTemperature = computed(() =>
    this.unit() === 'C' ? this.celsius() : this.value(),
  )

  setTemperature(temperature: number): void {
    if (this.unit() === 'C') {
      this.setCelsius(temperature);
    } else {
      this.setFahrenheit(temperature);
    }
  }
}
