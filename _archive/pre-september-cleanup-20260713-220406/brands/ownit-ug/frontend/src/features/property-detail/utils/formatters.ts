export const formatUGX = (amount: number) => {
  if (amount == null || isNaN(amount)) return "Price on request";
  if (amount >= 1e9) return `UGX ${(amount / 1e9).toFixed(1)}B`;
  if (amount >= 1e6) return `UGX ${(amount / 1e6).toFixed(0)}M`;
  return `UGX ${amount.toLocaleString()}`;
};

export const normalizeUG = (p: string) => {
  const digits = p.replace(/\D/g, '');
  if (digits.startsWith('256')) return digits;
  if (digits.startsWith('0')) return '256' + digits.slice(1);
  return digits;
};
