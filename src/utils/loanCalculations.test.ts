import { getInterestRate, getMonthlyRepayment } from "./loanCalculations";

describe("getInterestRate", () => {
  it.each([
    [1000, 0.05],
    [4999, 0.05],
    [5000, 0.1],
    [9999, 0.1],
    [10000, 0.15],
    [14999, 0.15],
    [15000, 0.2],
    [20000, 0.2],
  ])("returns %i%% rate for an amount of £%i", (amount, expectedRate) => {
    expect(getInterestRate(amount)).toBe(expectedRate);
  });

  it("falls back to the top tier above the documented range", () => {
    expect(getInterestRate(25000)).toBe(0.2);
  });
});

describe("getMonthlyRepayment", () => {
  it("matches a hand-calculated repayment (£7,500 at 10% over 2½ years)", () => {
    const repayment = getMonthlyRepayment(7500, 0.1, 30);

    expect(Math.round(repayment)).toBe(284);
  });

  it("scales with the loan amount", () => {
    const smaller = getMonthlyRepayment(1000, 0.05, 12);
    const larger = getMonthlyRepayment(2000, 0.05, 12);

    expect(larger).toBeCloseTo(smaller * 2, 5);
  });
});
