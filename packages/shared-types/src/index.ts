export * from './events';

// Shared primitives – Tier -1 foundation
export type UUID = string;

export enum UserRole {
  VISITOR = 'visitor',
  BUYER = 'buyer',
  OWNER = 'owner',
  AGENT = 'agent',
  BROKER = 'broker',
  LAWYER = 'lawyer',
  VALUER = 'valuer',
  DEVELOPER = 'developer',
  ADMIN = 'admin',
}

export enum VerificationLevel {
  UNVERIFIED = 0,
  PHONE_VERIFIED = 1,
  IDENTITY_VERIFIED = 2,
  PROFESSIONAL_VERIFIED = 3,
  PROPERTY_VERIFIED = 4,
  VIDEO_VERIFIED = 5,
  TRUST_CERTIFIED = 6,
  PREMIUM_TRUSTED = 7,
}
