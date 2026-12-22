import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-app-name-input',
  styleUrl: './app-name-input.css',
  templateUrl: './app-name-input.html',
})
export class AppNameInput {

  // input gets value from the parent component via the caption attribute
  readonly caption = input('Name');
  // model gets both value from the parent component and updates it when changed
  readonly value = model('');


}
