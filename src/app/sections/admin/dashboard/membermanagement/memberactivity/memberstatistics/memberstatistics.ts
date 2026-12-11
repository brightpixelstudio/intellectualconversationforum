import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { GetUserStatistics } from '../../../../../../models/statistics/getuserstatistics';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBolt, faFilePen, faComment } from '@fortawesome/free-solid-svg-icons';
import { GlobalService } from '../../../../../../services/globalservice';

@Component({
  selector: 'memberstatistics',
  imports: [DecimalPipe, FontAwesomeModule],
  templateUrl: './memberstatistics.html',
  styleUrl: './memberstatistics.css',
})
export class MemberStatistics {
  @Input({ required: true }) statistics?: GetUserStatistics;

  constructor(public globalService: GlobalService) {}

  faBolt = faBolt;
  faFilePen = faFilePen;
  faComment = faComment;
}
