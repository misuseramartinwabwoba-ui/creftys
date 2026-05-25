export interface TenantSettings {
  defaultCurrency: string;
  supportedCurrencies: string[];
  measurementSystem: "metric" | "imperial";
  languages: string[];
  timezone: string;
  dataRetentionDays: number;
}
