import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { MailoValidationContext } from '../contracts/mailo.context';

export class MailoRule implements ValidationRule<MailoValidationContext> {
  id = 'MAILO';
  category = RuleCategory.LEGAL;
  stage = ValidationStage.TENURE;
  metadata = {
    description: 'Validates Mailo tenure dual-ownership and Kibanja compliance.',
    requiresExternalService: false,
    enabled: true,
    tags: ['mailo', 'kibanja', 'busuulu'],
  };

  buildContext(property: any): MailoValidationContext {
    return {
      tenureType: property.tenureType,
      status: property.status,
      kibanjaDetails: property.kibanjaDetails,
    };
  }

  async execute(ctx: MailoValidationContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    if (!ctx.tenureType?.includes('mailo')) return issues;

    if (ctx.status === 'ACTIVE' && !ctx.kibanjaDetails) {
      issues.push({
        ruleId: `${this.id}-001`,
        category: this.category,
        stage: this.stage,
        riskLevel: RiskLevel.HIGH,
        status: ValidationStatus.FAIL,
        message: 'Active Mailo land missing Kibanja occupant details.',
      });
    }

    if (ctx.kibanjaDetails) {
      if (!ctx.kibanjaDetails.endagaanoDocumentId) {
        issues.push({
          ruleId: `${this.id}-002`,
          category: this.category,
          stage: this.stage,
          riskLevel: RiskLevel.HIGH,
          status: ValidationStatus.FAIL,
          message: 'Kibanja holder missing Endagaano document (Busuulu compliance).',
        });
      }
      if (ctx.tenureType === 'kibanja_kabaka' && ctx.kibanjaDetails.landlordType !== 'BUGANDA_LAND_BOARD') {
        issues.push({
          ruleId: `${this.id}-003`,
          category: this.category,
          stage: this.stage,
          riskLevel: RiskLevel.CRITICAL,
          status: ValidationStatus.FAIL,
          message: 'Kibanja_kabaka landlord must be Buganda Land Board.',
        });
      }
    }

    return issues;
  }
}
