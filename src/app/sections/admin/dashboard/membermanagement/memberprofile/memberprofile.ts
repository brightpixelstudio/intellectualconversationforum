import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { DatePipe, JsonPipe, DecimalPipe } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBolt } from '@fortawesome/free-solid-svg-icons';
import { GlobalService } from '../../../../../services/globalservice';

@Component({
  selector: 'memberprofile',
  imports: [DatePipe, JsonPipe, DecimalPipe, FontAwesomeModule],
  templateUrl: './memberprofile.html',
  styleUrl: './memberprofile.css',
})
export class MemberProfile implements OnChanges {
  @Input({ required: true }) getUserProfile: any = null;
  @Input({ required: true }) isAdmin: boolean = false;
  @Input({ required: true }) canUpdate = false;

  faBolt = faBolt;

  constructor(public globalService: GlobalService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['getUserProfile'] && this.getUserProfile) {
      // Update any local properties needed for displaying the profile.
    }
  }
}
