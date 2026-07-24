const MIN_LOAN_TERM_MONTHS = 12;
const MAX_LOAN_TERM_MONTHS = 60;
const LOAN_TERM_STEP_MONTHS = 6;

const formatLoanTerm = (months: number): string => {
  const years = Math.floor(months / 12);
  const isHalfYear = months % 12 !== 0;

  return `${years}${isHalfYear ? "½" : ""} year${months === 12 ? "" : "s"}`;
};

export interface LoanTermOption {
  months: number;
  label: string;
}

// 1-5 years in 6-month steps, e.g. index 3 -> 2½ years.
export const LOAN_TERM_OPTIONS: LoanTermOption[] = Array.from(
  {
    length:
      (MAX_LOAN_TERM_MONTHS - MIN_LOAN_TERM_MONTHS) / LOAN_TERM_STEP_MONTHS +
      1,
  },
  (_, index) => {
    const months = MIN_LOAN_TERM_MONTHS + index * LOAN_TERM_STEP_MONTHS;
    return { months, label: formatLoanTerm(months) };
  }
);
