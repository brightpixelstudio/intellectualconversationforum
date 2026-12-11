import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCircleQuestion } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'faq',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  faCircleQuestion = faCircleQuestion;
}
