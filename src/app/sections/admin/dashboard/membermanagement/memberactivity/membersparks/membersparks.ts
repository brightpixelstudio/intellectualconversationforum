import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { GetSparksByMember } from '../../../../../../models/sparks/getsparksbymember';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'membersparks',
  imports: [DecimalPipe, JsonPipe],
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
