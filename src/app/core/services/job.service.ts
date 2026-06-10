import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { JobPost, JobStatus, JobApplication, ApplicationStatus } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class JobService {
  private mockJobs: JobPost[] = [
    { id: 'j1', companyId: 'u2', companyName: 'Shield Security',
      title: 'Armed Response Officer', description: 'Respond to alarms and guard residential estates.',
      location: 'Sandton, GP', psiraGradeRequired: 'Grade C',
      shiftType: '12-hour rotating', salaryRange: 'R7000 - R9000',
      status: JobStatus.ACTIVE, postedAt: '2024-06-01', expiresAt: '2024-07-01', applicantCount: 14 },
    { id: 'j3', companyId: 'u8', companyName: 'Fidelity Services Group',
      title: 'Site Supervisor', description: 'Manage a team of 10 guards at a shopping centre.',
      location: 'Pretoria, GP', psiraGradeRequired: 'Grade B',
      shiftType: 'Day shift', salaryRange: 'R12000 - R15000',
      status: JobStatus.ACTIVE, postedAt: '2024-06-03', expiresAt: '2024-07-03', applicantCount: 22 },
    { id: 'j4', companyId: 'u9', companyName: 'ADT Security',
      title: 'Control Room Operator', description: 'Monitor CCTV and dispatch response teams.',
      location: 'Cape Town, WC', psiraGradeRequired: 'Grade A',
      shiftType: 'Night shift', salaryRange: 'R9000 - R12000',
      status: JobStatus.ACTIVE, postedAt: '2024-06-05', expiresAt: '2024-07-05', applicantCount: 6 }
  ];

  private mockApplications: JobApplication[] = [
    { id: 'a1', jobId: 'j1', jobTitle: 'Armed Response Officer', officerId: 'u1',
      officerName: 'John Dlamini', officerPsiraNumber: 'PSR-1234567', officerGrade: 'Grade C',
      appliedAt: '2024-06-10', status: ApplicationStatus.APPLIED, notes: '' },
    { id: 'a3', jobId: 'j3', jobTitle: 'Site Supervisor', officerId: 'u1',
      officerName: 'John Dlamini', officerPsiraNumber: 'PSR-1234567', officerGrade: 'Grade C',
      appliedAt: '2024-06-11', status: ApplicationStatus.SHORTLISTED, notes: '' }
  ];

  getActiveJobs(filters?: Partial<{ location: string; grade: string; keyword: string }>): Observable<JobPost[]> {
    let jobs = this.mockJobs.filter(j => j.status === JobStatus.ACTIVE);
    if (filters?.location) jobs = jobs.filter(j => j.location.toLowerCase().includes(filters.location!.toLowerCase()));
    if (filters?.grade) jobs = jobs.filter(j => j.psiraGradeRequired === filters.grade);
    if (filters?.keyword) jobs = jobs.filter(j => j.title.toLowerCase().includes(filters.keyword!.toLowerCase()));
    return of(jobs).pipe(delay(300));
  }

  getMyApplications(officerId: string): Observable<JobApplication[]> {
    return of(this.mockApplications.filter(a => a.officerId === officerId)).pipe(delay(300));
  }

  applyToJob(jobId: string, officerId: string): Observable<JobApplication> {
    const job = this.mockJobs.find(j => j.id === jobId);
    const newApp: JobApplication = {
      id: 'a' + Date.now(), jobId, jobTitle: job?.title || '',
      officerId, officerName: 'John Dlamini', officerPsiraNumber: 'PSR-1234567',
      officerGrade: 'Grade C', appliedAt: new Date().toISOString(),
      status: ApplicationStatus.APPLIED, notes: ''
    };
    this.mockApplications.push(newApp);
    return of(newApp).pipe(delay(300));
  }
}