import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { LoginRequest } from '../models/login/loginrequest';
import { LoginResponse } from '../models/login/loginresponse';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/Auth`;

  private readonly tokenStorageKey = 'accessToken';
  private readonly userGuidStorageKey = 'userGuid';
  private readonly usernameStorageKey = 'username';
  private readonly expiresAtStorageKey = 'expiresAt';

  private userGuid: string | null = localStorage.getItem(this.userGuidStorageKey);
  private username: string | null = localStorage.getItem(this.usernameStorageKey);
  private expiresAt: string | null = localStorage.getItem(this.expiresAtStorageKey);

  private userTypeId: number | null = null;
  private userId: number | null = null;

  private accessToken: string | null = localStorage.getItem(this.tokenStorageKey);

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.isLoggedInSubject.next(this.isLoggedIn());
  }

  private isLoggedInSubject = new BehaviorSubject<boolean>(
    !!localStorage.getItem(this.tokenStorageKey),
  );

  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request).pipe(
      tap((response) => {
        this.accessToken = response.token;
        this.userGuid = response.userGuid;
        this.username = response.username;
        this.expiresAt = response.expiresAt;
        this.userTypeId = response.usertypeid;
        this.userId = response.userid;

        localStorage.setItem(this.tokenStorageKey, response.token);
        localStorage.setItem(this.userGuidStorageKey, response.userGuid);
        localStorage.setItem(this.usernameStorageKey, response.username);
        localStorage.setItem(this.expiresAtStorageKey, response.expiresAt);
        localStorage.setItem('userTypeIdStorageKey', response.usertypeid.toString());
        localStorage.setItem('userIdStorageKey', response.userid.toString());

        this.isLoggedInSubject.next(true);
      }),
    );
  }

  getUserGuid(): string | null {
    return this.userGuid;
  }

  getUsername(): string | null {
    return this.username;
  }

  getExpiresAt(): string | null {
    return this.expiresAt;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getUserTypeId(): number | null {
    if (this.userTypeId !== null) {
      return this.userTypeId;
    }

    const storedValue = localStorage.getItem('userTypeIdStorageKey');

    this.userTypeId = storedValue ? Number(storedValue) : null;

    return this.userTypeId;
  }

  getUserId(): number | null {
    if (this.userId !== null) {
      return this.userId;
    }

    const storedValue = localStorage.getItem('userIdStorageKey');

    this.userId = storedValue ? Number(storedValue) : null;

    return this.userId;
  }

  isLoggedIn(): boolean {
    if (!this.accessToken) {
      return false;
    }

    try {
      const payload = this.accessToken.split('.')[1];

      if (!payload) {
        this.clearToken();
        return false;
      }

      const decodedPayload = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));

      // JWT expiration is expressed in seconds.
      const expiration = decodedPayload.exp;

      if (typeof expiration !== 'number' || expiration * 1000 <= Date.now()) {
        this.clearToken();
        return false;
      }

      return true;
    } catch {
      this.clearToken();
      return false;
    }
  }

  private clearToken(): void {
    this.accessToken = null;
    this.userGuid = null;
    this.username = null;
    this.expiresAt = null;
    this.userTypeId = null;
    this.userId = null;

    localStorage.removeItem(this.tokenStorageKey);
    localStorage.removeItem(this.userGuidStorageKey);
    localStorage.removeItem(this.usernameStorageKey);
    localStorage.removeItem(this.expiresAtStorageKey);
    localStorage.removeItem('userTypeIdStorageKey');
    localStorage.removeItem('userIdStorageKey');

    this.isLoggedInSubject.next(false);
  }

  logout(): void {
    this.clearToken();
    this.router.navigateByUrl('/', { replaceUrl: true });
  }
}
