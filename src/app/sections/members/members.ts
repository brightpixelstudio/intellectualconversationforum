import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ApiServiceUser } from '../../services/userservice';
import { ApiServiceStatistics } from '../../services/statisticservice';
import { ApiServiceAdmin } from '../../services/adminservice';
import { MemberSearch } from '../../models/admin/membersearch';
import { GetNewestMembers } from '../../models/getnewestmembers';
import { GetMostPostsMembers } from '../../models/getmostpostsmembers';
import { GetLatestLoginsMembers } from '../../models/getlatestloginsmembers';
import { MemberReportType } from '../../enums/memberreportype';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faTrash,
  faPencil,
  faMagnifyingGlassChart,
  faUser,
  faBolt,
} from '@fortawesome/free-solid-svg-icons';
import { GlobalService } from '../../services/globalservice';

@Component({
  selector: 'members',
  imports: [DatePipe, FontAwesomeModule, FormsModule, DecimalPipe],
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members implements OnInit {
  memberListGetAllProfile: MemberSearch[] = [];
  memberListGetNewestMembers: GetNewestMembers[] = [];
  memberListMostPostsMembers: GetMostPostsMembers[] = [];
  memberListLatestLoginsMembers: GetLatestLoginsMembers[] = [];
  protected MemberReportType = MemberReportType;
  reportType = MemberReportType.All;
  userguid: string = '';
  faTrash = faTrash;
  faPencil = faPencil;
  faUser = faUser;
  faBolt = faBolt;
  faMagnifyingGlassChart = faMagnifyingGlassChart;
  loading = false;
  searchText = '';
  errorMessage = '';
  showError = false;
  hasSearched = false;

  constructor(
    private apiService: ApiServiceUser,
    private apiServiceStatistics: ApiServiceStatistics,
    private apiServiceAdmin: ApiServiceAdmin,
    public authService: AuthService,
    private cdr: ChangeDetectorRef,
    private globalService: GlobalService,
  ) {}

  ngOnInit(): void {
    this.userguid = this.authService.getUserGuid() ?? '';
    this.onMemberTypeChange('all');
  }
  searchMembers(): void {
    const search = this.searchText.trim();

    if (search.length < 3) {
      this.hasSearched = false;
      this.memberListGetAllProfile = [];
      return;
    }

    this.hasSearched = true;
    this.showError = false;
    this.loading = true;
    this.errorMessage = '';

    this.apiServiceAdmin.searchMembers(search, false).subscribe({
      next: (data) => {
        this.memberListGetAllProfile = data;
        this.loading = false;

        if (data.length === 0) {
          this.errorMessage = 'No members found.';
        }

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Member search failed:', err);
        this.errorMessage = 'Unable to search members.';
        this.loading = false;
        this.showError = true;
        this.cdr.detectChanges();
      },
    });
  }

  onMemberTypeChange(value: string) {
    // Load the correct data
    switch (value) {
      case 'all':
        this.reportType = MemberReportType.All;
        break;

      case 'newest':
        this.reportType = MemberReportType.Newest;
        this.apiService.getNewestMembers().subscribe((data: GetNewestMembers[]) => {
          this.memberListGetNewestMembers = data;
          this.cdr.detectChanges();
        });
        break;

      case 'mostposts':
        this.reportType = MemberReportType.MostPosts;
        this.apiServiceStatistics.getMostPostsMembers().subscribe((data: GetMostPostsMembers[]) => {
          this.memberListMostPostsMembers = data;
          this.cdr.detectChanges();
        });
        break;

      case 'lastlogin':
        this.reportType = MemberReportType.LastLogin;
        this.apiService.getLatestLoginsMembers().subscribe((data: GetLatestLoginsMembers[]) => {
          this.memberListLatestLoginsMembers = data;
          this.cdr.detectChanges();
        });
        break;
    }
  }

  removeMember<T>(list: T[], condition: (item: T) => boolean): void {
    const index = list.findIndex(condition);
    if (index !== -1) {
      list.splice(index, 1);
    }
  }

  onDeleteUser(guid: string): void {
    const confirmed = window.confirm('Are you sure you want to delete this member?');
    if (confirmed) {
      this.apiService.deleteUser(guid).subscribe({
        next: (response) => {
          // remove the record from all lists (although they might be loaded yet) (no reason to reload)
          this.removeMember(this.memberListGetAllProfile, (user) => user.userguid === guid);
          this.removeMember(this.memberListGetNewestMembers, (user) => user.userguid === guid);
          this.removeMember(this.memberListMostPostsMembers, (user) => user.userguid === guid);
          this.removeMember(this.memberListLatestLoginsMembers, (user) => user.userguid === guid);
        },
        error: (error) => {
          window.alert('Error deleting the member');
        },
      });
    }
  }
}
