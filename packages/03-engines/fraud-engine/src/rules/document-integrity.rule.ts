import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { FraudContext } from '../contracts/fraud.context';

export class DocumentIntegrityRule implements ValidationRule<FraudContext> {
  id = 'FRAUD-DOC';
  category = RuleCategory.FRAUD;
  stage = ValidationStage.VERIFICATION;
  metadata = {
    description: 'OCR document integrity check (integration pending).',
    requiresExternalService: true,
    enabled: false,
    tags: ['ocr', 'document'],
  };

  buildContext(property: any): FraudContext {
    return { kibanjaDetails: property.kibanjaDetails };
  }

  async execute(_ctx: FraudContext): Promise<ValidationIssue[]> {
    return [];
  }
}
