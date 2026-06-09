export enum ValidationStage {
  GEOGRAPHIC = 'GEOGRAPHIC',
  TENURE = 'TENURE',
  OCCUPANCY = 'OCCUPANCY',
  VERIFICATION = 'VERIFICATION',
  INVARIANT = 'INVARIANT',
}

export enum RuleCategory {
  LEGAL = 'LEGAL',
  SPATIAL = 'SPATIAL',
  IDENTITY = 'IDENTITY',
  FRAUD = 'FRAUD',
  VERIFICATION = 'VERIFICATION',
}

export enum RiskLevel {
  NONE = 'NONE',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum ValidationStatus {
  PASS = 'PASS',
  FAIL = 'FAIL',
  PENDING_EXTERNAL = 'PENDING_EXTERNAL',
}

export enum TrustTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

export interface RuleMetadata {
  description: string;
  requiresExternalService: boolean;
  enabled: boolean;
  tags?: string[];
}

export interface ValidationRule<TContext = unknown> {
  id: string;
  category: RuleCategory;
  stage: ValidationStage;
  metadata: RuleMetadata;
  buildContext(property: any): TContext;
  execute(context: TContext): Promise<ValidationIssue[]>;
}

export interface ValidationIssue {
  ruleId: string;
  category: RuleCategory;
  stage: ValidationStage;
  riskLevel: RiskLevel;
  status: ValidationStatus;
  message: string;
  technicalDetails?: string;
}

export interface PipelineReport {
  categoriesRun: RuleCategory[];
  totalRules: number;
  issuesByCategory: Partial<Record<RuleCategory, ValidationIssue[]>>;
  summary: ValidationResult;
}

export interface ValidationResult {
  isValid: boolean;
  overallRisk: RiskLevel;
  trustTier: TrustTier;
  issues: ValidationIssue[];
  metadata: {
    processedAt: string;
    engineVersion: string;
  };
}

export type { PropertyValidationData } from './contracts/property-validation-data';
