import type { Property } from "../entities/property.entity";

export class PropertyVerifiedEvent {
  constructor(public readonly property: Property) {}
}
