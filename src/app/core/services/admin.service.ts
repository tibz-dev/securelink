import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, UserRole, VerificationStatus } from '../models/user.model';
import { AuditLog, VerificationQueueItem } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private mockUsers: User[] = [
    { id: 'u1', email: 'officer@test.com', role: UserRole.OFFICER, fullName: 'John Dlamini',
      verificationStatus: VerificationStatus.VERIFIED, isActive: true, createdAt: '2024-01-10' },
    { id: 'u2', email: 'company@test.com', role: UserRole.COMPANY, fullName: 'Shield Security',
      verificationStatus: VerificationStatus.VERIFIED, isActive: true, createdAt: '2024-01-12' },
    { id: 'u5', email: 'officer2@test.com', role: UserRole.OFFICER, fullName: 'Thabo Mokoena',
      verificationStatus: VerificationStatus.PENDING, isActive: true, createdAt: '2024-06-01' },
    { id: 'u6', email: 'company2@test.com', role: UserRole.COMPANY, fullName: 'Eagle Eye Security',
      verificationStatus: VerificationStatus.RESUBMISSION_REQUIRED, isActive: false, createdAt: '2024-05-15' }
  ];

  private mockVerificationQueue: VerificationQueueItem[] = [
    { id: 'vq1', userId: 'u5', userName: 'Thabo Mokoena', userRole: 'OFFICER',
      documentType: 'PSIRA Certificate', submittedAt: '2024-06-01',
      status: 'PENDING', assignedOfficerId: null, assignedOfficerName: null, notes: '' },
    { id: 'vq2', userId: 'u6', userName: 'Eagle Eye Security', userRole: 'COMPANY',
      documentType: 'Company Registration', submittedAt: '2024-05-20',
      status: 'RESUBMISSION_REQUIRED', assignedOfficerId: 'u4', assignedOfficerName: 'Verification Officer', notes: 'ID copy was blurry' },
    { id: 'vq3', userId: 'u7', userName: 'Sipho Zulu', userRole: 'OFFICER',
      documentType: 'Firearm Competency', submittedAt: '2024-06-08',
      status: 'PENDING', assignedOfficerId: null, assignedOfficerName: null, notes: '' }
  ];

  private mockAuditLogs: AuditLog[] = [
    { id: 'al1', actorId: 'u3', actorName: 'Super Admin', actorRole: 'SUPER_ADMIN',
      action: 'VERIFY_USER', targetType: 'USER', targetId: 'u1',
      detail: 'Verified PSIRA certificate for John Dlamini', timestamp: '2024-06-01T09:00:00', ipAddress: '196.25.1.1' },
    { id: 'al2', actorId: 'u4', actorName: 'Verification Officer', actorRole: 'VERIFICATION_OFFICER',
      action: 'REQUEST_RESUBMISSION', targetType: 'DOCUMENT', targetId: 'vq2',
      detail: 'Requested resubmission - ID copy blurry', timestamp: '2024-05-22T14:30:00', ipAddress: '196.25.1.2' },
    { id: 'al3', actorId: 'u3', actorName: 'Super Admin', actorRole: 'SUPER_ADMIN',
      action: 'ASSIGN_VERIFICATION_OFFICER', targetType: 'QUEUE_ITEM', targetId: 'vq2',
      detail: 'Assigned to Verification Officer', timestamp: '2024-05-21T10:00:00', ipAddress: '196.25.1.1' },
    { id: 'al4', actorId: 'u3', actorName: 'Super Admin', actorRole: 'SUPER_ADMIN',
      action: 'DEACTIVATE_USER', targetType: 'USER', targetId: 'u6',
      detail: 'Account deactivated pending re-verification', timestamp: '2024-05-23T11:00:00', ipAddress: '196.25.1.1' }
  ];

  private mockVerificationOfficers: User[] = [
    { id: 'u4', email: 'verifier@test.com', role: UserRole.VERIFICATION_OFFICER,
      fullName: 'Verification Officer', verificationStatus: VerificationStatus.VERIFIED,
      isActive: true, createdAt: '2024-01-01' }
  ];

  getAllUsers(): Observable<User[]> {
    return of(this.mockUsers).pipe(delay(300));
  }

  getVerificationQueue(): Observable<VerificationQueueItem[]> {
    return of(this.mockVerificationQueue).pipe(delay(300));
  }

  approveVerification(queueId: string): Observable<void> {
    const item = this.mockVerificationQueue.find(q => q.id === queueId);
    if (item) item.status = 'VERIFIED';
    return of(undefined).pipe(delay(300));
  }

  rejectVerification(queueId: string, notes: string): Observable<void> {
    const item = this.mockVerificationQueue.find(q => q.id === queueId);
    if (item) { item.status = 'REJECTED'; item.notes = notes; }
    return of(undefined).pipe(delay(300));
  }

  requestResubmission(queueId: string, notes: string): Observable<void> {
    const item = this.mockVerificationQueue.find(q => q.id === queueId);
    if (item) { item.status = 'RESUBMISSION_REQUIRED'; item.notes = notes; }
    return of(undefined).pipe(delay(300));
  }

  assignVerificationOfficer(queueId: string, officerId: string): Observable<void> {
    const item = this.mockVerificationQueue.find(q => q.id === queueId);
    const officer = this.mockVerificationOfficers.find(o => o.id === officerId);
    if (item && officer) {
      item.assignedOfficerId = officerId;
      item.assignedOfficerName = officer.fullName;
    }
    return of(undefined).pipe(delay(300));
  }

  getAuditLogs(): Observable<AuditLog[]> {
    return of(this.mockAuditLogs).pipe(delay(300));
  }

  getVerificationOfficers(): Observable<User[]> {
    return of(this.mockVerificationOfficers).pipe(delay(300));
  }

  toggleUserActive(userId: string): Observable<void> {
    const user = this.mockUsers.find(u => u.id === userId);
    if (user) user.isActive = !user.isActive;
    return of(undefined).pipe(delay(300));
  }

  updateUserRole(userId: string, role: UserRole): Observable<void> {
    const user = this.mockUsers.find(u => u.id === userId);
    if (user) user.role = role;
    return of(undefined).pipe(delay(300));
  }
}