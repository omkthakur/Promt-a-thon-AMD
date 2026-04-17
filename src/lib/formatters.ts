/**
 * Formats a number as Indian Rupee (INR) currency.
 * Uses the 'en-IN' locale for proper digit grouping (e.g., 1,00,000).
 */
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
};
