import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { TenureValidationContext } from '../contracts/tenure.context';

export class TenureRule implements ValidationRule<TenureValidationContext> {
  id = 'TEN';
  category = RuleCategory.LEGAL;
  stage = ValidationStage.TENURE;
  metadata = {
    description: 'Constitutional citizenship and leasehold restrictions.',
    requiresExternalService: true,
    enabled: true,
    tags: ['citizenship', 'leasehold'],
  };

  buildContext(property: any): TenureValidationContext {
    return {
      tenureType: property.tenureType,
      isCitizen: true, // placeholder
    };
  }

  async execute(ctx: TenureValidationContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    const forbidden = ['freehold', 'mailo', 'mailo_kabaka', 'customary'];
    if (!ctx.isCitizen && forbidden.includes(ctx.tenureType ?? '')) {
      issues.push({
        ruleId: `${this.id}-001`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.CRITICAL,
        status: ValidationStatus.FAIL,
        message: `Non‑citizens cannot hold ${ctx.tenureType} tenure.`,
      });
    }
    if (ctx.tenureType === 'leasehold' || ctx.tenureType === 'leasehold_kabaka') {
      issues.push({
        ruleId: `${this.id}-002`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.NONE,
        status: ValidationStatus.PENDING_EXTERNAL,
        message: 'Leasehold duration validation requires external lease data.',
      });
    }
    return issues;
  }
}
