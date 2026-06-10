import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User, UserRole, VerificationStatus, AuthToken, LoginCredentials } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  private mockUsers: Record<string, { password: string; user: User }> = {
    'officer@test.com': {
      password: 'password',
      user: {
        id: 'u1', email: 'officer@test.com', role: UserRole.OFFICER,
        fullName: 'John Dlamini', verificationStatus: VerificationStatus.VERIFIED,
        isActive: true, createdAt: '2024-01-01'
      }
    },
    'company@test.com': {
      password: 'password',
      user: {
        id: 'u2', email: 'company@test.com', role: UserRole.COMPANY,
        fullName: 'Shield Security Pty Ltd', verificationStatus: VerificationStatus.VERIFIED,
        isActive: true, createdAt: '2024-01-01'
      }
    },
    'admin@test.com': {
      password: 'password',
      user: {
        id: 'u3', email: 'admin@test.com', role: UserRole.SUPER_ADMIN,
        fullName: 'Super Admin', verificationStatus: VerificationStatus.VERIFIED,
        isActive: true, createdAt: '2024-01-01'
      }
    },
    'verifier@test.com': {
      password: 'password',
      user: {
        id: 'u4', email: 'verifier@test.com', role: UserRole.VERIFICATION_OFFICER,
        fullName: 'Verification Officer', verificationStatus: VerificationStatus.VERIFIED,
        isActive: true, createdAt: '2024-01-01'
      }
    }
  };

  constructor(private router: Router) {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.currentUserSubject.next(JSON.parse(stored));
    }
  }

  login(credentials: LoginCredentials): Observable<AuthToken> {
    const match = this.mockUsers[credentials.email];
    if (!match || match.password !== credentials.password) {
      throw new Error('Invalid credentials');
    }
    const token: AuthToken = {
      accessToken: 'mock-jwt-token',
      refreshToken: 'mock-refresh-token',
      expiresIn: 3600,
      user: match.user
    };
    return of(token).pipe(
      delay(500),
      tap(t => {
        localStorage.setItem('accessToken', t.accessToken);
        localStorage.setItem('currentUser', JSON.stringify(t.user));
        this.currentUserSubject.next(t.user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.getValue();
  }

  hasRole(...roles: UserRole[]): boolean {
    const user = this.getCurrentUser();
    return !!user && roles.includes(user.role);
  }

  redirectByRole(): void {
    const user = this.getCurrentUser();
    if (!user) return;
    switch (user.role) {
      case UserRole.OFFICER:
        this.router.navigate(['/officer/dashboard']); break;
      case UserRole.COMPANY:
        this.router.navigate(['/company/dashboard']); break;
      case UserRole.ADMIN:
      case UserRole.SUPER_ADMIN:
      case UserRole.VERIFICATION_OFFICER:
        this.router.navigate(['/admin/dashboard']); break;
    }
  }
}