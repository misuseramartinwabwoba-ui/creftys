import type { ValidationIssue, ValidationResult } from '@creftys/validation-framework';
import { RiskLevel, TrustTier } from '@creftys/validation-framework';

export class VerificationEngine {
  /**
   * Evaluates a list of issues and produces a weighted trust tier.
   * Future: incorporate evidence scoring, identity confidence,
   * document integrity, and external verification status.
   */
  evaluate(issues: ValidationIssue[]): ValidationResult {
    const overallRisk = this.calculateOverallRisk(issues);
    const trustTier = this.calculateTrustTier(issues, overallRisk);

    return {
      isValid: !issues.some(i => i.riskLevel === RiskLevel.CRITICAL),
      overallRisk,
      trustTier,
      issues,
      metadata: {
        processedAt: new Date().toISOString(),
        engineVersion: '1.0.0',
      },
    };
  }

  private calculateOverallRisk(issues: ValidationIssue[]): RiskLevel {
    const weight: Record<RiskLevel, number> = {
      [RiskLevel.NONE]: 0,
      [RiskLevel.LOW]: 1,
      [RiskLevel.MEDIUM]: 2,
      [RiskLevel.HIGH]: 3,
      [RiskLevel.CRITICAL]: 4,
    };
    let max = RiskLevel.NONE;
    let maxW = 0;
    for (const i of issues) {
      if (weight[i.riskLevel] > maxW) {
        maxW = weight[i.riskLevel];
        max = i.riskLevel;
      }
    }
    return max;
  }

  /**
   * Trust tier calculation – will evolve to include:
   * - number of passing rules
   * - number of pending external checks
   * - identity confidence score
   * - document verification score
   */
  private calculateTrustTier(issues: ValidationIssue[], risk: RiskLevel): TrustTier {
    const total = issues.length;
    if (total === 0) return TrustTier.PLATINUM;

    const failed = issues.filter(i => i.status === 'FAIL').length;
    const pending = issues.filter(i => i.status === 'PENDING_EXTERNAL').length;
    const ratio = (total - failed - pending) / total;

    if (risk === RiskLevel.CRITICAL || ratio < 0.5) return TrustTier.BRONZE;
    if (risk === RiskLevel.HIGH || ratio < 0.75) return TrustTier.SILVER;
    if (risk === RiskLevel.MEDIUM || pending > 0) return TrustTier.GOLD;
    return TrustTier.PLATINUM;
  }
}
