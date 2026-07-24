import { useState } from "react";
import { LOAN_TERM_OPTIONS } from "@/utils/loanTermOptions";
import { getInterestRate, getMonthlyRepayment } from "@/utils/loanCalculations";

const MIN_LOAN_AMOUNT = 1000;
const MAX_LOAN_AMOUNT = 20000;
const LOAN_AMOUNT_STEP = 100;

export const useLoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(7500);
  const [loanDurationOptionIndex, setLoanDurationOptionIndex] = useState(3);

  const loanTermOption = LOAN_TERM_OPTIONS[loanDurationOptionIndex];
  const interestRate = getInterestRate(loanAmount);
  const monthlyRepayment = getMonthlyRepayment(loanAmount, interestRate, loanTermOption.months);

  return {
    loanAmount,
    setLoanAmount,
    minLoanAmount: MIN_LOAN_AMOUNT,
    maxLoanAmount: MAX_LOAN_AMOUNT,
    loanAmountStep: LOAN_AMOUNT_STEP,
    loanDurationOptionIndex,
    setLoanDurationOptionIndex,
    maxLoanDurationOptionIndex: LOAN_TERM_OPTIONS.length - 1,
    loanTermLabel: loanTermOption.label,
    interestRate,
    monthlyRepayment,
  };
};
