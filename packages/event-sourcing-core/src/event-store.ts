// Append‑only event store (in‑memory for now, replace with DB later)
import type { DomainEvent } from "@creftys/shared-types";

export class EventStore {
  private events: DomainEvent[] = [];

  append(event: DomainEvent): void {
    this.events.push(event);
  }

  getEventsByTraceId(traceId: string): DomainEvent[] {
    return this.events.filter(e => e.traceId === traceId);
  }
}
