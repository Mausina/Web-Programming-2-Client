import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthUser, LoginInput, LoginResponse, RegisterInput } from '../models/user';

const TOKEN_KEY = 'accessToken';
const USER_KEY = 'authUser';

function readStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/v1/auth';

  private accessToken = signal<string | null>(localStorage.getItem(TOKEN_KEY));

  readonly user = signal<AuthUser | null>(readStoredUser());
  readonly isLoggedIn = computed(() => this.user() !== null);

  register(data: RegisterInput): Observable<AuthUser> {
    return this.http.post<AuthUser>(`${this.baseUrl}/register`, data);
  }

  login(data: LoginInput): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, data, { withCredentials: true })
      .pipe(tap((res) => this.store(res)));
  }

  refresh(): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/refresh`, {}, { withCredentials: true })
      .pipe(tap((res) => this.store(res)));
  }

  logout(): Observable<{ message: string }> {
    return this.http
      .post<{ message: string }>(`${this.baseUrl}/logout`, {}, { withCredentials: true })
      .pipe(tap(() => this.clear()));
  }

  token(): string | null {
    return this.accessToken();
  }

  clear(): void {
    this.accessToken.set(null);
    this.user.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private store(res: LoginResponse): void {
    this.accessToken.set(res.accessToken);
    localStorage.setItem(TOKEN_KEY, res.accessToken);
    if (res.user) {
      this.user.set(res.user);
      localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    }
  }
}