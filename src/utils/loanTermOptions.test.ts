import { LOAN_TERM_OPTIONS } from "./loanTermOptions";

describe("LOAN_TERM_OPTIONS", () => {
  it("covers 1-5 years in 6-month steps", () => {
    expect(LOAN_TERM_OPTIONS).toHaveLength(9);
    expect(LOAN_TERM_OPTIONS[0].months).toBe(12);
    expect(LOAN_TERM_OPTIONS[LOAN_TERM_OPTIONS.length - 1].months).toBe(60);
  });

  it.each([
    [12, "1 year"],
    [18, "1½ years"],
    [30, "2½ years"],
    [60, "5 years"],
  ])("labels %i months as %s", (months, expectedLabel) => {
    const option = LOAN_TERM_OPTIONS.find((option) => option.months === months);

    expect(option?.label).toBe(expectedLabel);
  });
});
