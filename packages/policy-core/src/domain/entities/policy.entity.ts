export interface Policy {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  rule: string;
  enforcement: "HARD" | "SOFT";
  active: boolean;
}
