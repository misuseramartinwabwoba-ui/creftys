import type { Property } from "../entities/property.entity";

export class PropertySoldEvent {
  constructor(public readonly property: Property) {}
}
