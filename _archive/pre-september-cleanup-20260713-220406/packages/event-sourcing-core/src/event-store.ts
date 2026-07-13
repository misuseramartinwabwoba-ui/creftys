import type { DomainEvent } from "@creftys/shared-types";

/**
 * Event Store: The Long-Term Memory
 * Responsibility: Persist every event to the PostGIS/PostgreSQL ledger 
 * for auditability and system reconstruction.
 */
export class EventStore {
  async save(event: DomainEvent): Promise<void> {
    console.log(`[EventStore] Persisting event ${event.id} to immutable ledger...`);
    // Database transaction logic to record transactions permanently
  }

  async getStream(aggregateId: string): Promise<DomainEvent[]> {
    console.log(`[EventStore] Replaying stream for ${aggregateId}...`);
    return []; // Returns historical events to reconstruct state
  }
}
