export interface DomainEvent {
  eventType: string;
  aggregateId: string;
  occurredAt: Date;
  payload: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

export interface EventMetadata {
  correlationId?: string;
  causationId?: string;
  userId?: string;
  tenantId?: string;
}

export type ModuleLifecycleStatus = 
  | 'REGISTERED'
  | 'INITIALIZING'
  | 'RUNNING'
  | 'SHUTTING_DOWN'
  | 'ERROR';

export interface KernelConfig {
  strictMode?: boolean;
  enableEventValidation?: boolean;
}
