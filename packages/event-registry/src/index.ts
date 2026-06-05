/**
 * Canonical event types for Creftys OS.
 * Any event emitted must be declared here.
 */

export const AllowedEvents = [
  'PropertyCreated',
  'PropertyUpdated',
  'PropertyVerified',
  'PropertySold',
  'LeadCreated',
  'LeadClaimed',
  'CommissionCalculated',
  'AgentVerified',
  'UserRegistered',
] as const;

export type EventType = typeof AllowedEvents[number];

export interface EventRegistry {
  isRegistered(eventType: string): boolean;
  getAll(): readonly EventType[];
}

export const eventRegistry: EventRegistry = {
  isRegistered: (eventType: string): boolean => {
    return AllowedEvents.includes(eventType as EventType);
  },
  getAll: () => AllowedEvents,
};
