const INTEREST_RATE_TIERS = [
  { maxAmount: 4999, rate: 0.05 },
  { maxAmount: 9999, rate: 0.1 },
  { maxAmount: 14999, rate: 0.15 },
  { maxAmount: 20000, rate: 0.2 },
] as const;

export const getInterestRate = (amount: number): number => {
  const tier = INTEREST_RATE_TIERS.find((tier) => amount <= tier.maxAmount);
  return tier?.rate ?? INTEREST_RATE_TIERS[INTEREST_RATE_TIERS.length - 1].rate;
};

export const getMonthlyRepayment = (
  amount: number,
  annualInterestRate: number,
  termMonths: number
): number => {
  const monthlyRate = annualInterestRate / 12;
  const growth = Math.pow(1 + monthlyRate, termMonths);

  return (amount * monthlyRate * growth) / (growth - 1);
};
