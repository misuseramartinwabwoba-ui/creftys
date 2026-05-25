// Placeholder for Kafka / RabbitMQ adapter
import type { DomainEvent } from "@creftys/shared-types";
import { EventStore } from "./event-store";

export class KafkaAdapter {
  private store: EventStore;

  constructor(store: EventStore) {
    this.store = store;
  }

  async publish(event: DomainEvent): Promise<void> {
    // TODO: connect to Kafka and send message
    console.log(`[KafkaAdapter] Publishing event ${event.type}`);
    this.store.append(event);
  }

  async subscribe(eventType: string, handler: (event: DomainEvent) => Promise<void>): Promise<void> {
    // TODO: register consumer
  }
}
