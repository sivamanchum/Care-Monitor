import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Observable, of, tap, throwError } from 'rxjs';


interface LoginReq { email: string; password: string; }
interface LoginRes { token: string; user: { email: string } }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = '/api/login';

  constructor(private http: HttpClient, private cookie: CookieService) {}
  private tokenKey = 'auth_token';
  private userKey = 'auth_user_email';
  
  login({ email, password }: LoginReq): Observable<LoginRes> {
    if (!email || !password) {
      return throwError(() => new Error('Email and password required'));
    }

    // Very simple token generation (Base64 of email + timestamp)
    const token = btoa(`${email}:${Date.now()}`);
    console.log(token)
    // Cookie expiry = 4 hours
    const expires = new Date();
    expires.setHours(expires.getHours() + 4);

    this.cookie.set(this.tokenKey, token, { expires, path: '/' });
    this.cookie.set(this.userKey, email, { expires, path: '/' });

    return of({ token, user: { email } });
  }

  logout() {
    this.cookie.deleteAll();
  }

  isAuthenticated(): boolean {
    return this.cookie.check(this.tokenKey);
  }

  getToken(): string | null {
    return this.cookie.get(this.tokenKey) || null;
  }

  getUserEmail(): string | null {
    return this.cookie.get(this.userKey) || null;
  }
}
