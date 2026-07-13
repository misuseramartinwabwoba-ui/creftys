import type { FeatureFlag } from '../../domain/entities/feature-flag.entity';

export class FeatureGate {
  private flags: FeatureFlag[];

  constructor(flags: FeatureFlag[]) {
    this.flags = flags;
  }

  can(feature: string, tenantId: string): boolean {
    const flag = this.flags.find(f => f.key === feature && f.tenantId === tenantId);
    return flag?.enabled === true;
  }

  listForTenant(tenantId: string): FeatureFlag[] {
    return this.flags.filter(f => f.tenantId === tenantId);
  }
}
