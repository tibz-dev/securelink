import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Officer, VerificationStatus, UserRole } from '../models/user.model';
import { WorkExperience, Education, Certificate } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class OfficerService {
  private mockOfficer: Officer = {
    id: 'u1', email: 'officer@test.com', role: UserRole.OFFICER,
    fullName: 'John Dlamini', verificationStatus: VerificationStatus.VERIFIED,
    isActive: true, createdAt: '2024-01-01',
    psiraNumber: 'PSR-1234567', psiraGrade: 'Grade C',
    psiraExpiry: '2025-12-31', idNumber: '9001015009087',
    phone: '0821234567', location: 'Johannesburg, GP',
    isProfilePublic: true, isCommunityEligible: true, profileCompletionPct: 85
  };

  private mockExperience: WorkExperience[] = [
    { id: 'e1', officerId: 'u1', companyName: 'Securitas SA', position: 'Armed Response Officer',
      startDate: '2020-01-01', endDate: '2022-12-31', isCurrent: false,
      description: 'Armed response and site guarding', isVerified: true },
    { id: 'e2', officerId: 'u1', companyName: 'G4S South Africa', position: 'Senior Guard',
      startDate: '2023-01-01', endDate: '', isCurrent: true,
      description: 'Control room operations and site supervision', isVerified: false }
  ];

  private mockEducation: Education[] = [
    { id: 'd1', officerId: 'u1', institution: 'SASSETA', qualification: 'NQF Level 3',
      fieldOfStudy: 'Security Practice', startDate: '2019-01-01', endDate: '2019-11-30', isVerified: true }
  ];

  private mockCertificates: Certificate[] = [
    { id: 'c1', officerId: 'u1', name: 'Firearm Competency', issuer: 'SAPS',
      issueDate: '2021-06-01', expiryDate: '2026-06-01', documentUrl: '', isVerified: true },
    { id: 'c2', officerId: 'u1', name: 'First Aid Level 1', issuer: 'Red Cross',
      issueDate: '2022-03-01', expiryDate: '2025-03-01', documentUrl: '', isVerified: false }
  ];

  getProfile(): Observable<Officer> {
    return of(this.mockOfficer).pipe(delay(300));
  }

  updateProfile(data: Partial<Officer>): Observable<Officer> {
    this.mockOfficer = { ...this.mockOfficer, ...data };
    return of(this.mockOfficer).pipe(delay(300));
  }

  getExperience(): Observable<WorkExperience[]> {
    return of(this.mockExperience).pipe(delay(300));
  }

  getEducation(): Observable<Education[]> {
    return of(this.mockEducation).pipe(delay(300));
  }

  getCertificates(): Observable<Certificate[]> {
    return of(this.mockCertificates).pipe(delay(300));
  }
}