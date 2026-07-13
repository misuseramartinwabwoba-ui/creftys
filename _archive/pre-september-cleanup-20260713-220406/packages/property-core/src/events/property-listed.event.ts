import type { Property } from "../entities/property.entity";

export class PropertyListedEvent {
  constructor(public readonly property: Property) {}
}
