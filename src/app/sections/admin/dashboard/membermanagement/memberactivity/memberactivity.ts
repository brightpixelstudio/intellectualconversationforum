import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MemberRecentPosts } from '../memberactivity/memberrecentposts/memberrecentposts';
import { MemberRecentComments } from '../memberactivity/memberrecentcomments/memberrecentcomments';
import { MemberPostRatings } from '../memberactivity/memberpostratings/memberpostratings';
import { MemberCommentRatings } from '../memberactivity/membercommentratings/membercommentratings';
import { MemberAccountStatusHistory } from '../memberactivity/memberaccountstatushistory/memberaccountstatushistory';
import { MemberNotifications } from '../memberactivity/membernotifications/membernotifications';
import { MemberReported } from '../memberactivity/memberreported/memberreported';
import { MemberStatistics } from '../memberactivity/memberstatistics/memberstatistics';
// import { MemberSparks } from '../memberactivity/membersparks/membersparks';
import { AuthService } from '../../../../../services/auth';
import { MemberSparks } from './membersparks/membersparks';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faLightbulb,
  faFilePen,
  faComment,
  faBookOpen,
  faChartLine,
  faBell,
  faFlag,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'memberactivity',
  imports: [
    MemberStatistics,
    MemberRecentPosts,
    MemberRecentComments,
    MemberPostRatings,
    MemberCommentRatings,
    MemberAccountStatusHistory,
    MemberNotifications,
    MemberReported,
    MemberSparks,
    FontAwesomeModule,
  ],
  templateUrl: './memberactivity.html',
  styleUrl: './memberactivity.css',
})
export class MemberActivity implements OnChanges {
  @Input({ required: true }) memberProfile!: any;
  @Input({ required: true }) isAdmin = false;

  canUpdate = false;
  faLightbulb = faLightbulb;
  faFilePen = faFilePen;
  faComment = faComment;
  faBookOpen = faBookOpen;
  faChartLine = faChartLine;
  faBell = faBell;
  faFlag = faFlag;
  constructor(private authService: AuthService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['memberProfile']) {
      const loggedInUserGuid = this.authService.getUserGuid();

      const profileGuid = this.memberProfile?.getUserProfile.guid;

      this.canUpdate =
        (!!loggedInUserGuid &&
          !!profileGuid &&
          profileGuid.trim().toLowerCase() === loggedInUserGuid.trim().toLowerCase()) ||
        this.isAdmin;
    }
  }
}
