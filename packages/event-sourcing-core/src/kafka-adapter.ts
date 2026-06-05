import type { DomainEvent } from "@creftys/shared-types";

export class KafkaAdapter {
  async publish(event: DomainEvent): Promise<void> {
    console.log(`[KafkaAdapter] Streaming ${event.type} to external topic`);
  }
}
