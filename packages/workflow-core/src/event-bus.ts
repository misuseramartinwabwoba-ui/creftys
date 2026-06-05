import type { DomainEvent } from "@creftys/shared-types";

type EventHandler = (event: DomainEvent) => Promise<void>;

/**
 * Event Bus: The Nervous System
 * Responsibility: Decoupled communication. Dispatches events to 
 * secondary listeners (WhatsApp, Analytics, Audit UI).
 */
export class EventBus {
  private handlers: Map<string, EventHandler[]> = new Map();

  subscribe(eventType: string, handler: EventHandler) {
    const current = this.handlers.get(eventType) || [];
    this.handlers.set(eventType, [...current, handler]);
  }

  async emit(event: DomainEvent): Promise<void> {
    console.log(`[EventBus] Emitting ${event.type} to subscribers...`);
    const subscribers = this.handlers.get(event.type) || [];
    await Promise.all(subscribers.map(handler => handler(event)));
  }
}
