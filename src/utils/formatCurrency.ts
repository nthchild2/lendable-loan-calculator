export const formatCurrency = (amount: number, fractionDigits = 0): string =>
  `£${amount.toLocaleString("en-GB", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })}`;
