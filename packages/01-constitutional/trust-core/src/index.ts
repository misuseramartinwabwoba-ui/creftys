import type { Evidence } from '@creftys/evidence-core';
import type { Identity } from '@creftys/identity-core';

export interface TrustScore {
  subject: string;
  score: number;        // 0..1
  confidence: number;   // 0..1
  evidenceCount: number;
}

export interface TrustPolicy {
  evaluate(evidence: Evidence[], subjectIdentity?: Identity): TrustScore;
}
