import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-app-inout',
  styleUrl: './app-inout.css',
  templateUrl: './app-inout.html',
})
export class AppInout {

  readonly Id = input.required<string>();
  readonly value = input.required<string>();
  // sends an event to the parent component to indicate a clear request
  readonly clearequest = output<string>();
  readonly UpperRequested = output<string>();
  readonly clear = () => {
    this.clearequest.emit('');
  };  
  readonly upper = () => {
    this.UpperRequested.emit(this.Id().toUpperCase() );
  }
}