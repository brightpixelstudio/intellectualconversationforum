// src/app/services/api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { environment } from '../../environments/environment';
import { GetMostPostsMembers } from '../models/getmostpostsmembers';

@Injectable({
  providedIn: 'root', // Makes the service a global singleton
})
export class ApiServiceStatistics {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/statistic';
  private apiSparksUrl = environment.apiUrl + '/sparks';

  // GET request to fetch data
  getMostPostsMembers(): Observable<GetMostPostsMembers[]> {
    return this.http.get<GetMostPostsMembers[]>(this.apiUrl + '/GetMostPostsMembers');
  }

  // GET request to fetch data
  getStatistics(): Observable<any> {
    // NOTE - you dont need models for this architecture
    const getMostPopularCatagories$ = this.http.get(this.apiUrl + `/GetMostPopularCatagories`);
    const getMostPostsMembers$ = this.http.get(this.apiUrl + `/GetMostPostsMembers`);
    const getHighestRatingPosts$ = this.http.get(this.apiUrl + `/GetHighestRatingPosts`);
    const getMostPopularPostWithComments$ = this.http.get(
      this.apiUrl + `/GetMostPopularPostWithComments`,
    );
    const getSparksTopContributors$ = this.http.get(
      this.apiSparksUrl + `/GetSparksTopContributors`,
    );
    const getSparksTopByActivityCode$ = this.http.get(
      this.apiSparksUrl + `/GetSparksTopByActivityCode`,
    );
    return forkJoin({
      getMostPopularCatagories: getMostPopularCatagories$,
      getMostPostsMembers: getMostPostsMembers$,
      getHighestRatingPosts: getHighestRatingPosts$,
      getMostPopularPostWithComments: getMostPopularPostWithComments$,
      getSparksTopContributors: getSparksTopContributors$,
      getSparksTopByActivityCode: getSparksTopByActivityCode$,
    });
  }
}
