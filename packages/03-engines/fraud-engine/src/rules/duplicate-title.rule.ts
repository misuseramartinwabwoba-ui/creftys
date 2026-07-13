import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { FraudContext } from '../contracts/fraud.context';

export class DuplicateTitleRule implements ValidationRule<FraudContext> {
  id = 'FRAUD-DUP';
  category = RuleCategory.FRAUD;
  stage = ValidationStage.VERIFICATION;
  metadata = {
    description: 'Duplicate title detection via UgNLIS (integration pending).',
    requiresExternalService: true,
    enabled: false,
    tags: ['duplicate-title', 'ugnlis'],
  };

  buildContext(property: any): FraudContext {
    return {
      parcels: property.parcels,
      kibanjaDetails: property.kibanjaDetails,
    };
  }

  async execute(_ctx: FraudContext): Promise<ValidationIssue[]> {
    return [];
  }
}
