import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLightbulb, faPencil } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'sparks',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './sparks.html',
  styleUrl: './sparks.css',
})
export class Sparks {
  faPencil = faPencil;
  faLightbulb = faLightbulb;
}
