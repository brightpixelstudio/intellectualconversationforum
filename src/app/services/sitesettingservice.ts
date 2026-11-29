// src/app/services/api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { SiteSetting } from '../models/sitesettings/sitesetting';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root', // Makes the service a global singleton
})
export class ApiServiceSiteSetting {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/sitesettings'; // Uses the API URL from environment

  getSiteSettings(): Observable<SiteSetting[]> {
    return this.http.get<SiteSetting[]>(this.apiUrl + '/getsitesettings');
  }
  submitReportedUpdate(settingkey: string, settingvalue: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateSiteSetting`, {
      settingkey,
      settingvalue,
    });
  }
}
