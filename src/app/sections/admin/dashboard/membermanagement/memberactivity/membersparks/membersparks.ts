import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { GetSparksByMember } from '../../../../../../models/sparks/getsparksbymember';

@Component({
  selector: 'membersparks',
  imports: [DecimalPipe],
  templateUrl: './membersparks.html',
  styleUrl: './membersparks.css',
})
export class MemberSparks {
  @Input() sparks: GetSparksByMember[] = [];

  getTotalSparks(): number {
    return this.sparks.reduce((total, item) => total + item.totalSparks, 0);
  }

  getTotalActivityCount(): number {
    return this.sparks.reduce((total, item) => total + item.activityCount, 0);
  }
}
