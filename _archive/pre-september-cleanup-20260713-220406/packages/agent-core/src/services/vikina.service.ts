import type { VikinaCircle } from "../entities/vikina-circle.entity";

/**
 * Can an agent share a listing with this circle?
 */
export function canShareWithCircle(circle: VikinaCircle, agentId: string): boolean {
  return circle.memberIds.includes(agentId);
}
