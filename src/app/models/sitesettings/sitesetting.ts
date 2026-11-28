export interface SiteSetting {
  siteSettingId: number;
  settingKey: string;
  settingValue: string;
  description: string | null;
  dateAdded: Date;
  dateUpdated: Date | null;
}
