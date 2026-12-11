import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Druglisting } from '../druglisting/druglisting';
 
@Component({
  imports: [CommonModule, Druglisting],
  selector: 'app-regular-dashboard',
  styleUrls: ['./regular-dashboard.css'],
  templateUrl: './regular-dashboard.html',
})
export class RegularDashboard {}
