import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { GetUserStatistics } from '../../../../../../models/statistics/getuserstatistics';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLightbulb, faFilePen, faComment } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'memberstatistics',
  imports: [DecimalPipe, FontAwesomeModule],
  templateUrl: './memberstatistics.html',
  styleUrl: './memberstatistics.css',
})
export class MemberStatistics {
  @Input({ required: true }) statistics?: GetUserStatistics;

  faLightbulb = faLightbulb;
  faFilePen = faFilePen;
  faComment = faComment;
}
