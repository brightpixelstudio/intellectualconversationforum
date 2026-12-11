import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBookOpen } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'about',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  faBookOpen = faBookOpen;
}
