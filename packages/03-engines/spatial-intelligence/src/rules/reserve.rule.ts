import type { ValidationRule, ValidationIssue } from '@creftys/validation-framework';
import { ValidationStage, RiskLevel, ValidationStatus, RuleCategory } from '@creftys/validation-framework';
import type { ReserveContext } from '../contracts/reserve.context';

export class ReserveOverlapRule implements ValidationRule<ReserveContext> {
  id = 'RESERVE';
  category = RuleCategory.SPATIAL;
  stage = ValidationStage.GEOGRAPHIC;
  metadata = {
    description: 'Protected area overlap (NEMA, NFA). Currently external integration required.',
    requiresExternalService: true,
    enabled: false, // disabled until NEMA/NFA APIs available
    tags: ['wetland', 'forest', 'reserve'],
  };

  buildContext(property: any): ReserveContext {
    return { parcels: property.parcels ?? [] };
  }

  async execute(_ctx: ReserveContext): Promise<ValidationIssue[]> {
    return []; // disabled
  }
}
