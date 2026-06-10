export enum UserRole {
  OFFICER = 'OFFICER',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN',
  VERIFICATION_OFFICER = 'VERIFICATION_OFFICER',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  RESUBMISSION_REQUIRED = 'RESUBMISSION_REQUIRED'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  verificationStatus: VerificationStatus;
  isActive: boolean;
  createdAt: string;
}

export interface Officer extends User {
  psiraNumber: string;
  psiraGrade: string;
  psiraExpiry: string;
  idNumber: string;
  phone: string;
  location: string;
  isProfilePublic: boolean;
  isCommunityEligible: boolean;
  profileCompletionPct: number;
}

export interface Company extends User {
  companyName: string;
  registrationNumber: string;
  vatNumber: string;
  contactPerson: string;
  phone: string;
  industry: string;
  subscriptionTier: 'FREE' | 'BASIC' | 'PRO' | 'ENTERPRISE';
  subscriptionExpiry: string;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}