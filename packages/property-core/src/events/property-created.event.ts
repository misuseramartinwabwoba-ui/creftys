import type { Property } from "../entities/property.entity";

export class PropertyCreatedEvent {
  constructor(public readonly property: Property) {}
}
