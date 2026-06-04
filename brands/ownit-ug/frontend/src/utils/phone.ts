export function normalizeUgPhone(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    digits = '256' + digits.slice(1);
  } else if (digits.startsWith('256') && digits.length === 12) {
    // already ok
  } else if (digits.startsWith('+256') && digits.length === 13) {
    digits = digits.slice(1);
  } else {
    throw new Error('Invalid Ugandan number – use 07XXXXXXXX or +2567XXXXXXXX');
  }
  return digits;
}