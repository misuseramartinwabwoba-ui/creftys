import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { SpousalConsentContext } from '../contracts/spousal.context';

export class SpousalConsentRule implements ValidationRule<SpousalConsentContext> {
  id = 'SPOUSE';
  category = RuleCategory.LEGAL;
  stage = ValidationStage.TENURE;
  metadata = {
    description: 'Family land spousal consent requirement under Land Act.',
    requiresExternalService: false,
    enabled: true,
    tags: ['family-land', 'spousal-consent'],
  };

  buildContext(property: any): SpousalConsentContext {
    return {
      isFamilyLand: property.isFamilyLand,
      spousalConsentDocumentId: property.spousalConsentDocumentId,
    };
  }

  async execute(ctx: SpousalConsentContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    if (ctx.isFamilyLand && !ctx.spousalConsentDocumentId) {
      issues.push({
        ruleId: `${this.id}-001`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.CRITICAL,
        status: ValidationStatus.FAIL,
        message: 'Family land requires written spousal consent.',
      });
    }
    return issues;
  }
}
