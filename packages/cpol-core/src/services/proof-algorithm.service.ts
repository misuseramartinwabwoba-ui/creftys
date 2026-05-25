export const generateProof = (data: any): string => {
  return "PROOF_TOKEN_" + Math.random().toString(36).substring(7);
};
