import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
  it("defaults to no decimal places", () => {
    expect(formatCurrency(284)).toBe("£284");
  });

  it("supports a fixed number of decimal places", () => {
    expect(formatCurrency(7500, 2)).toBe("£7,500.00");
  });

  it("adds thousands separators", () => {
    expect(formatCurrency(1000000)).toBe("£1,000,000");
  });
});
