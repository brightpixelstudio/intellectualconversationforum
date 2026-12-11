import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faClipboardList } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'guidelines',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './guidelines.html',
  styleUrl: './guidelines.css',
})
export class Guidelines {
  faClipboardList = faClipboardList;
}
