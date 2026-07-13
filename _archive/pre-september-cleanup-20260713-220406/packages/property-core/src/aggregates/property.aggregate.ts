import type { DomainEvent, UUID } from '@creftys/shared-types';
import { EventTypes } from '@creftys/shared-types';
import type { Property } from '../entities/property.entity';
import type { PropertyDTO } from '../dto/property-response.dto';

interface PropertyListedPayload {
  propertyId: UUID;
  agentId: UUID;
}

export class PropertyAggregate {
  private events: DomainEvent[] = [];

  constructor(private property: Property) {}

  /**
   * Domain policy – never in a brand.
   */
  canBeFeatured(): boolean {
    return (
      this.property.verification === 'VERIFIED' &&
      this.property.status === 'ACTIVE'
    );
  }

  /**
   * Transitions the property to LISTED and emits a typed domain event.
   */
  markListed(agentId: UUID): void {
    if (this.property.status !== 'ACTIVE') {
      throw new Error('Only active properties can be listed');
    }
    this.property.status = 'LISTED';
    this.addEvent({
      id: crypto.randomUUID(),
      type: EventTypes.PROPERTY_LISTED,
      aggregateId: this.property.id,
      aggregateType: 'Property',
      version: 1,
      timestamp: new Date().toISOString(),
      payload: {
        propertyId: this.property.id,
        agentId,
      } as PropertyListedPayload,
    });
  }

  private addEvent(event: DomainEvent): void {
    this.events.push(event);
  }

  getUncommittedEvents(): ReadonlyArray<DomainEvent> {
    return [...this.events];
  }

  /**
   * Rehydrates the aggregate from a DTO.
   * In production this will load events from the event store.
   */
  static async rehydrate(dto: PropertyDTO): Promise<PropertyAggregate> {
    const property: Property = {
      id: dto.id,
      type: 'LAND',
      tenureType: 'freehold',
      parcels: [],
      titles: [],
      status: dto.status as Property['status'],
      verification: dto.isVerified ? 'VERIFIED' : 'UNVERIFIED',
      priceUgx: dto.price,
      currency: 'UGX',
      countryCode: 'UG',
      listingAgentId: '',
      diasporaEligible: false,
      fractionalAvailable: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return new PropertyAggregate(property);
  }
}