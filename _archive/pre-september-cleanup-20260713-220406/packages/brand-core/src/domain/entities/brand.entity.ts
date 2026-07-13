export type BrandType = "PRIMARY" | "SUB_BRAND";

export interface Brand {
  id: string;
  tenantId: string;          // references Tenant.id from tenant-core
  parentBrandId?: string;    // only for SUB_BRAND
  type: BrandType;
  displayName: string;
  active: boolean;
}
