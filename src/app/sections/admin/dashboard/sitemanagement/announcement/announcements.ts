import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ApiServiceAnnouncment } from '../../../../../services/announcmentservice';
import { GlobalService } from '../../../../../services/globalservice';
import { getannouncements } from '../../../../../models/announcement/getannouncments';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPencil, faHourglassEnd } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'announcements',
  imports: [DatePipe, FormsModule, FontAwesomeModule],
  templateUrl: './announcements.html',
  styleUrl: './announcements.css',
})
export class Announcements {
  startDate = '';
  endDate = '';
  announcementid = 0;
  title = '';
  announcement = '';
  dateexpire = '';
  announcementList!: getannouncements[];
  showSuccess = false;
  showError = false;
  errorMsg = '';
  successMsg = '';
  showNew = false;
  showUpdate = false;
  gettingAnnouncements = false;
  insertingAnnouncement = false;
  updatingAnnouncement = false;
  faPencil = faPencil;
  faHourglassEnd = faHourglassEnd;
  btText = 'Add Announcement';
  editMode: boolean = false;

  constructor(
    private apiServiceAnnouncment: ApiServiceAnnouncment,
    private cdr: ChangeDetectorRef,
    private apiGlobalService: GlobalService,
  ) {}

  ngOnInit(): void {
    // set default date
    const date = new Date();
    date.setDate(date.getDate() + 2);
    this.dateexpire = date.toISOString().split('T')[0];

    // Set default dates
    const today = new Date();
    today.setDate(today.getDate() + 1);
    this.endDate = this.formatDate(today);

    const firstDay = new Date(today.getFullYear(), today.getMonth() - 3, 1);
    this.startDate = this.formatDate(firstDay);

    // load announcement
    this.loadannouncements();
  }

  loadannouncements(): void {
    this.cancelEdit();
    this.gettingAnnouncements = true;
    this.apiServiceAnnouncment.getAnnouncements(this.startDate, this.endDate, false).subscribe({
      next: (data) => {
        this.gettingAnnouncements = false;
        this.announcementList = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.gettingAnnouncements = false;
        this.cdr.detectChanges();
        console.error('One or more requests failed:', err);
      },
    });
  }

  expireAnnouncement(announcementid: number): void {
    if (!confirm('Are you sure you want to expire this Announcement?')) {
      return;
    }

    this.showSuccess = false;
    this.showError = false;

    this.apiServiceAnnouncment.expireAnnouncement(announcementid).subscribe({
      next: (data) => {
        this.successMsg = 'This Announcement was expired';
        this.showSuccess = true;
        this.showError = false;
        this.loadannouncements();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = 'There was an error expiring this Announcement';
        this.showSuccess = false;
        this.showError = true;
        this.cdr.detectChanges();

        this.showSuccess = false;
        this.showError = true;
        this.cdr.detectChanges();
        this.errorMsg = err;
      },
    });
  }

  addUpdateAnnouncement() {
    this.showSuccess = false;
    this.showError = false;

    if (
      !this.title.trim() ||
      this.title.trim().length < 10 ||
      !this.announcement.trim() ||
      this.announcement.trim().length < 10
    ) {
      return;
    }

    // are we adding or updating (create correct API call)
    const apiCall = this.editMode
      ? this.apiServiceAnnouncment.submitUpdateAnnouncement(
          this.announcementid,
          this.title,
          this.announcement,
          new Date(this.dateexpire),
        )
      : this.apiServiceAnnouncment.submitAddAnnouncement(
          this.announcementid,
          this.title,
          this.announcement,
          new Date(this.dateexpire),
        );

    this.btText = this.editMode ? 'Updating Announcement...' : 'Adding Announcement...';

    apiCall.subscribe({
      next: (data) => {
        this.successMsg = this.editMode
          ? 'This Announcement was updated'
          : 'This Announcement was added';
        this.cancelEdit();
        this.showSuccess = true;
        this.showError = false;
        this.loadannouncements();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = this.editMode
          ? 'There was an error updating the Announcement record'
          : 'There was an error inserting the Announcement record';
        this.showSuccess = false;
        this.showError = true;
        this.cdr.detectChanges();
      },
    });
  }

  // helpers
  updateAnnouncement(announcementid: number) {
    // get the record
    const announcement = this.announcementList.find((a) => a.announcementid === announcementid);
    if (!announcement) return;

    // fill in the fields
    this.announcementid = announcement.announcementid;
    this.title = announcement.title;
    this.announcement = announcement.announcement;
    this.dateexpire = new Date(announcement.dateexpire).toISOString().split('T')[0];

    // change button text
    this.editMode = true;
    this.btText = 'Update Announcement';
    this.showUpdate = true;
  }

  cancelEdit() {
    this.showSuccess = false;
    this.showError = false;
    this.showUpdate = false;
    this.showNew = false;

    // clear the fields
    this.announcementid = 0;
    this.title = '';
    this.announcement = '';

    const date = new Date();
    date.setDate(date.getDate() + 2);
    this.dateexpire = date.toISOString().split('T')[0];

    this.editMode = false;
    this.btText = 'Add Announcement';
  }

  // helpers
  formatDate(date: Date): string {
    return this.apiGlobalService.formatDate(date);
  }

  invalidDateRange(): boolean {
    this.errorMsg = 'Invalid date range';
    this.showError = this.apiGlobalService.invalidDateRange(this.startDate, this.endDate);
    return this.showError;
  }
}
