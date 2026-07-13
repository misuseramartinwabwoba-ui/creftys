export interface TrustScore {
  score: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  verified: boolean;
}

export const evaluateTrust = async (id: string): Promise<TrustScore> => {
  return { score: 0.9, risk: 'LOW', verified: true };
};
