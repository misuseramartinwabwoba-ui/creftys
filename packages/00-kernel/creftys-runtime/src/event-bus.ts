import { DomainEvent } from './types';

export type EventHandler = (event: DomainEvent) => void | Promise<void>;
export type EventUnsubscribe = () => void;

export class EventBus {
  private handlers: Map<string, Set<EventHandler>> = new Map();

  subscribe(eventType: string, handler: EventHandler): EventUnsubscribe {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, new Set());
    }
    this.handlers.get(eventType)!.add(handler);
    return () => {
      this.handlers.get(eventType)?.delete(handler);
    };
  }

  async publish(event: DomainEvent): Promise<void> {
    const handlers = this.handlers.get(event.eventType) || new Set();
    const promises = Array.from(handlers).map(h => h(event));
    await Promise.all(promises);
  }

  clear(): void {
    this.handlers.clear();
  }
}
