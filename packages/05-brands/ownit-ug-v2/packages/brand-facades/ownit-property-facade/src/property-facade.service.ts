import type { Property, PropertyDTO } from '@creftys/shared-domain';
import { PropertyAggregate } from '@creftys/shared-domain';
import type { UUID } from '@creftys/shared-types';
import { ValidationOrchestrator } from '@creftys/validation-framework';

export class PropertyFacade {
  private orchestrator = new ValidationOrchestrator();

  /**
   * Simulate fetching a property from a repository.
   * In production, this would call an API or load from an event store.
   */
  async getProperty(propertyId: UUID): Promise<Property | null> {
    // Placeholder – in real life you'd rehydrate from events
    const dto: PropertyDTO = {
      id: propertyId,
      price: 0,
      isVerified: false,
      status: 'DRAFT',
    };
    const aggregate = await PropertyAggregate.rehydrate(dto);
    return aggregate['property']; // return the inner Property object (adjust if needed)
  }

  /**
   * Create a new property (placeholder).
   * The actual creation should be handled by the core via a command.
   */
  async createProperty(input: {
    title: string;
    description: string;
    location: string;
    ownerId: UUID;
  }): Promise<PropertyAggregate> {
    // Stub – real implementation would use a domain command
    const dto: PropertyDTO = {
      id: crypto.randomUUID(),
      price: 0,
      isVerified: false,
      status: 'DRAFT',
    };
    return await PropertyAggregate.rehydrate(dto);
  }

  /**
   * Full validation of a property through the LIOS orchestrator.
   */
  async validateProperty(propertyId: UUID) {
    const property = await this.getProperty(propertyId);
    if (!property) throw new Error(`Property ${propertyId} not found`);
    const result = await this.orchestrator.validate(property);
    return result;
  }
}
