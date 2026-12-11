import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBolt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'sparks',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './sparks.html',
  styleUrl: './sparks.css',
})
export class Sparks {
  faBolt = faBolt;
}
