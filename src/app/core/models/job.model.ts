export enum JobStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  FILLED = 'FILLED'
}

export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  SHORTLISTED = 'SHORTLISTED',
  INTERVIEWED = 'INTERVIEWED',
  OFFERED = 'OFFERED',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN'
}

export interface JobPost {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  location: string;
  psiraGradeRequired: string;
  shiftType: string;
  salaryRange: string;
  status: JobStatus;
  postedAt: string;
  expiresAt: string;
  applicantCount: number;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  officerId: string;
  officerName: string;
  officerPsiraNumber: string;
  officerGrade: string;
  appliedAt: string;
  status: ApplicationStatus;
  notes: string;
}

export interface Certificate {
  id: string;
  officerId: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  documentUrl: string;
  isVerified: boolean;
}

export interface WorkExperience {
  id: string;
  officerId: string;
  companyName: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  isVerified: boolean;
}

export interface Education {
  id: string;
  officerId: string;
  institution: string;
  qualification: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  isVerified: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  sentAt: string;
  isRead: boolean;
  isReported: boolean;
}

export interface CommunityRoom {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isVerifiedOnly: boolean;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: string;
  targetType: string;
  targetId: string;
  detail: string;
  timestamp: string;
  ipAddress: string;
}

export interface VerificationQueueItem {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  documentType: string;
  submittedAt: string;
  status: string;
  assignedOfficerId: string | null;
  assignedOfficerName: string | null;
  notes: string;
}