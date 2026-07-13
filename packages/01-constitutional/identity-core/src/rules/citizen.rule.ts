import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { IdentityContext } from '../contracts/identity.context';

export class CitizenRule implements ValidationRule<IdentityContext> {
  id = 'ID-NIN';
  category = RuleCategory.IDENTITY;
  stage = ValidationStage.VERIFICATION;
  metadata = {
    description: 'NIN format validation (NIRA integration pending).',
    requiresExternalService: true,
    enabled: true,
    tags: ['nin', 'nira'],
  };

  buildContext(property: any): IdentityContext {
    return { listingAgentId: property.listingAgentId };
  }

  async execute(ctx: IdentityContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    const ninPattern = /^(CM|CW|CF)[0-9]{7}[A-Z0-9]{4}$/;
    if (ctx.listingAgentId && !ninPattern.test(ctx.listingAgentId)) {
      issues.push({
        ruleId: `${this.id}-001`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.HIGH,
        status: ValidationStatus.FAIL,
        message: 'Owner NIN format fails NIRA validation standard.',
      });
    }
    return issues;
  }
}
