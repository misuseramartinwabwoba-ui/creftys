export type TenantId = string;

export interface TenantSettings {
  defaultCurrency: string;
  measurementSystem: 'metric' | 'imperial';
  languages: string[];
  dataRetentionDays: number;
}

export interface FeatureFlag {
  key: string;
  enabled: boolean;
}

export interface Tenant {
  id: TenantId;
  name: string;
  displayName: string;
  alias?: string;
  settings: TenantSettings;
  features: FeatureFlag[];
  active: boolean;
}
export * from './seed/tenants.seed';
