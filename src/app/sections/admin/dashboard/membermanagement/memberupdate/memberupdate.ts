import { Component, EventEmitter, Output, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiServiceUser } from '../../../../../services/userservice';
import { ApiServiceAdmin } from '../../../../../services/adminservice';
import { GetAccountStatuses } from '../../../../../models/member/getaccountstatuses';
import { GetProfileMember } from '../../../../../models/member/getprofilemember';
import { AccountStatus } from '../../../../../enums/accountstatus';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'memberupdate',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './memberupdate.html',
  styleUrl: './memberupdate.css',
})
export class MemberUpdate implements OnInit {
  @Input({ required: true }) member!: GetProfileMember;

  accountStatuses: GetAccountStatuses[] = [];
  accountStatusId = AccountStatus.Active;
  reasonText = '';
  suspensionDays = 1;
  showSuccess = false;
  showError = false;
  errorMsg = '';
  AccountStatus = AccountStatus;
  updating = false;

  constructor(
    private apiServiceUser: ApiServiceUser,
    private apiServiceAdmin: ApiServiceAdmin,

    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.apiServiceUser.getAccountStatuses().subscribe({
      next: (data) => {
        this.accountStatuses = data;
        this.accountStatusId = this.member.accountstatusid;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Unable to load member profile:', err);
      },
    });
  }

  updateAccountStatus(): void {
    const reason = this.reasonText.trim();

    if (reason.length < 20) return;

    this.updating = true;
    this.errorMsg = '';
    this.showSuccess = false;
    this.showError = false;

    this.apiServiceAdmin
      .submitAccountStatus(
        this.member.userid,
        this.accountStatusId,
        reason,
        Number(this.accountStatusId) === AccountStatus.Suspended ? this.suspensionDays : null,
      )
      .subscribe({
        next: (data) => {
          this.updating = false;
          this.showSuccess = true;
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.updating = false;
          if (error.status === 400) {
            this.errorMsg =
              error.error?.message || 'Invalid data submitted. Please check your form.';
          } else {
            this.errorMsg =
              error.error?.message || 'An unexpected error occurred. Please try again.';
          }
        },
      });
  }

  // helpers
  isAccountStatusUpdateDisabled(): boolean {
    return (
      this.reasonText.trim().length < 20 ||
      (this.accountStatusId === AccountStatus.Suspended && this.suspensionDays <= 0)
    );
  }
}
