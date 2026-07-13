import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { SpatialContext } from '../contracts/spatial.context';

export class GeometryRule implements ValidationRule<SpatialContext> {
  id = 'SPATIAL';
  category = RuleCategory.SPATIAL;
  stage = ValidationStage.GEOGRAPHIC;
  metadata = {
    description: 'Minimum geometry requirements (≥3 coordinates per parcel).',
    requiresExternalService: false,
    enabled: true,
    tags: ['geometry', 'polygon'],
  };

  buildContext(property: any): SpatialContext {
    return { parcels: property.parcels ?? [] };
  }

  async execute(ctx: SpatialContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    for (const parcel of ctx.parcels) {
      if (!parcel.geometry || parcel.geometry.length < 3) {
        issues.push({
          ruleId: `${this.id}-001`,
          category: this.category,
          stage: this.stage,
          riskLevel: RiskLevel.CRITICAL,
          status: ValidationStatus.FAIL,
          message: 'Parcel geometry must have at least 3 coordinate pairs.',
        });
      }
    }
    return issues;
  }
}
