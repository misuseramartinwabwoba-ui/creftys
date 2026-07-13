export type { ProofOfLocation } from "./types"

export function verifyPresence(proof: ProofOfLocation): boolean {
  // Stub: real implementation will validate GPS + photo + timestamp
  return proof.isValid
}
