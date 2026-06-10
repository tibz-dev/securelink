import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Company, VerificationStatus, UserRole } from '../models/user.model';
import { JobPost, JobStatus, JobApplication, ApplicationStatus } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private mockCompany: Company = {
    id: 'u2', email: 'company@test.com', role: UserRole.COMPANY,
    fullName: 'Shield Security Pty Ltd', verificationStatus: VerificationStatus.VERIFIED,
    isActive: true, createdAt: '2024-01-01',
    companyName: 'Shield Security Pty Ltd', registrationNumber: '2019/123456/07',
    vatNumber: '4120123456', contactPerson: 'Mary Nkosi',
    phone: '0117654321', industry: 'Private Security',
    subscriptionTier: 'PRO', subscriptionExpiry: '2025-12-31'
  };

  private mockJobs: JobPost[] = [
    { id: 'j1', companyId: 'u2', companyName: 'Shield Security', title: 'Armed Response Officer',
      description: 'Respond to alarms and guard residential estates.',
      location: 'Sandton, GP', psiraGradeRequired: 'Grade C',
      shiftType: '12-hour rotating', salaryRange: 'R7000 - R9000',
      status: JobStatus.ACTIVE, postedAt: '2024-06-01', expiresAt: '2024-07-01', applicantCount: 14 },
    { id: 'j2', companyId: 'u2', companyName: 'Shield Security', title: 'Control Room Operator',
      description: 'Monitor CCTV and manage radio dispatch.',
      location: 'Midrand, GP', psiraGradeRequired: 'Grade B',
      shiftType: 'Night shift', salaryRange: 'R8000 - R11000',
      status: JobStatus.ACTIVE, postedAt: '2024-06-05', expiresAt: '2024-07-05', applicantCount: 7 }
  ];

  private mockApplications: JobApplication[] = [
    { id: 'a1', jobId: 'j1', jobTitle: 'Armed Response Officer', officerId: 'u1',
      officerName: 'John Dlamini', officerPsiraNumber: 'PSR-1234567', officerGrade: 'Grade C',
      appliedAt: '2024-06-10', status: ApplicationStatus.APPLIED, notes: '' },
    { id: 'a2', jobId: 'j1', jobTitle: 'Armed Response Officer', officerId: 'u5',
      officerName: 'Thabo Mokoena', officerPsiraNumber: 'PSR-7654321', officerGrade: 'Grade D',
      appliedAt: '2024-06-11', status: ApplicationStatus.SHORTLISTED, notes: 'Strong PSIRA record' }
  ];

  getProfile(): Observable<Company> {
    return of(this.mockCompany).pipe(delay(300));
  }

  getJobs(): Observable<JobPost[]> {
    return of(this.mockJobs).pipe(delay(300));
  }

  getApplicants(jobId?: string): Observable<JobApplication[]> {
    const result = jobId ? this.mockApplications.filter(a => a.jobId === jobId) : this.mockApplications;
    return of(result).pipe(delay(300));
  }

  updateApplicationStatus(applicationId: string, status: ApplicationStatus): Observable<void> {
    const app = this.mockApplications.find(a => a.id === applicationId);
    if (app) app.status = status;
    return of(undefined).pipe(delay(300));
  }

  createJob(job: Partial<JobPost>): Observable<JobPost> {
    const newJob: JobPost = {
      id: 'j' + Date.now(), companyId: 'u2', companyName: 'Shield Security',
      title: job.title || '', description: job.description || '',
      location: job.location || '', psiraGradeRequired: job.psiraGradeRequired || '',
      shiftType: job.shiftType || '', salaryRange: job.salaryRange || '',
      status: JobStatus.DRAFT, postedAt: new Date().toISOString(),
      expiresAt: '', applicantCount: 0
    };
    this.mockJobs.push(newJob);
    return of(newJob).pipe(delay(300));
  }
}