import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { IdentityContext } from '../contracts/identity.context';

export class CompanyRule implements ValidationRule<IdentityContext> {
  id = 'ID-URSB';
  category = RuleCategory.IDENTITY;
  stage = ValidationStage.VERIFICATION;
  metadata = {
    description: 'Corporate shareholder audit (URSB integration pending).',
    requiresExternalService: true,
    enabled: false,
    tags: ['ursb', 'corporate'],
  };

  buildContext(property: any): IdentityContext {
    return { listingAgentId: property.listingAgentId };
  }

  async execute(ctx: IdentityContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    if (ctx.listingAgentId?.startsWith('URSB-')) {
      issues.push({
        ruleId: `${this.id}-001`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.NONE,
        status: ValidationStatus.PENDING_EXTERNAL,
        message: 'Corporate shareholder audit unavailable until URSB integration enabled.',
      });
    }
    return issues;
  }
}
