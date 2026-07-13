import { PropertyAggregate, toPropertyValidationData } from '@creftys/shared-domain';
import type { PropertyValidationData } from '@creftys/validation-framework';
import type { UUID } from '@creftys/shared-types';
import { ValidationOrchestrator } from '@creftys/validation-framework';

export class PropertyFacade {
  private orchestrator = new ValidationOrchestrator();

  /**
   * Fetch a property as a DTO (no entity leak).
   */
  async getProperty(propertyId: UUID): Promise<PropertyValidationData | null> {
    // Placeholder – in production you would load the aggregate from a repository
    const aggregate = await PropertyAggregate.rehydrate({
      id: propertyId,
      price: 0,
      isVerified: false,
      status: 'DRAFT',
    });
    // @ts-ignore – aggregate holds the internal Property; convert to DTO
    const property = (aggregate as any).property;
    return toPropertyValidationData(property);
  }

  /**
   * Run the full LIOS validation pipeline on a property.
   */
  async validateProperty(propertyId: UUID) {
    const data = await this.getProperty(propertyId);
    if (!data) throw new Error(`Property ${propertyId} not found`);
    const result = await this.orchestrator.validate(data);
    return result;
  }
}
