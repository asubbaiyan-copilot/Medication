import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  imports: [CommonModule, MatButtonModule, MatIconModule],
  selector: 'app-not-found',
  styleUrls: ['./not-found.css'],
  templateUrl: './not-found.html',
})
export class NotFoundComponent {}
