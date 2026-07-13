import type { Policy } from '../../domain/entities/policy.entity';

export class PolicyEnforcer {
  private policies: Policy[];

  constructor(policies: Policy[]) {
    this.policies = policies;
  }

  check(tenantId: string, action: string): boolean {
    return this.policies.some(p =>
      p.tenantId === tenantId &&
      p.active &&
      p.rule === action
    );
  }
}
