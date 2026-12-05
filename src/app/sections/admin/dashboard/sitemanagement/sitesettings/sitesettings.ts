import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPencil } from '@fortawesome/free-solid-svg-icons';
import { SiteSetting } from '../../../../../models/sitesettings/sitesetting';
import { ApiServiceSiteSetting } from '../../../../../services/sitesettingservice';

@Component({
  selector: 'sitesettings',
  imports: [FormsModule, FontAwesomeModule],
  templateUrl: './sitesettings.html',
  styleUrl: './sitesettings.css',
})
export class SiteSettings {
  showSuccess = false;
  showError = false;
  showUpdate = false;
  updatingValue = false;
  errorMsg = '';
  response = '';
  settingKey = '';
  faPencil = faPencil;

  key = '';
  description = '';
  value = '';

  siteSettingsList: SiteSetting[] = [];

  constructor(
    private apiServiceSiteSetting: ApiServiceSiteSetting,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this.loadSiteSettings();
  }

  loadSiteSettings(): void {
    this.apiServiceSiteSetting.getSiteSettings().subscribe({
      next: (data) => {
        this.siteSettingsList = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cdr.detectChanges();
        console.error('One or more requests failed:', err);
      },
    });
  }

  updateSetting() {
    this.showSuccess = false;
    this.showError = false;
    this.updatingValue = true;

    // create the call
    const apiCall = this.apiServiceSiteSetting.submitReportedUpdate(this.settingKey, this.value);

    // make the call
    apiCall.subscribe({
      next: (data) => {
        this.showUpdate = false;
        this.showSuccess = true;
        this.showError = false;
        this.updatingValue = false;

        this.loadSiteSettings();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = 'There was an error updating the settings';
        this.showSuccess = false;
        this.showError = true;
        this.updatingValue = false;

        this.cdr.detectChanges();
      },
    });
  }

  // helpers
  updateSettingsShow(settingKey: string) {
    // find the record
    const record = this.siteSettingsList.find((x) => x.settingKey === settingKey);

    this.key = record!.settingKey;
    this.description = record!.description ?? '';
    this.value = record!.settingValue;

    this.showSuccess = false;
    this.showError = false;
    this.showUpdate = true;
    this.updatingValue = false;

    this.settingKey = settingKey;
    this.cdr.detectChanges();
  }
}
