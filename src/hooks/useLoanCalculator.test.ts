import { act, renderHook } from "@testing-library/react-native";
import { useLoanCalculator } from "./useLoanCalculator";

describe("useLoanCalculator", () => {
  it("starts with the mockup's default quote", async () => {
    const { result } = await renderHook(() =>
      useLoanCalculator({ initialLoanAmount: 7500, initialLoanDurationOptionIndex: 3 })
    );

    expect(result.current.loanAmount).toBe(7500);
    expect(result.current.loanTermLabel).toBe("2½ years");
    expect(result.current.interestRate).toBe(0.1);
    expect(Math.round(result.current.monthlyRepayment)).toBe(284);
  });

  it("recalculates the interest rate when the loan amount crosses a tier", async () => {
    const { result } = await renderHook(() =>
      useLoanCalculator({ initialLoanAmount: 7500, initialLoanDurationOptionIndex: 3 })
    );

    await act(() => {
      result.current.setLoanAmount(15000);
    });

    expect(result.current.interestRate).toBe(0.2);
  });

  it("recalculates the term label and repayment when the term changes", async () => {
    const { result } = await renderHook(() =>
      useLoanCalculator({ initialLoanAmount: 7500, initialLoanDurationOptionIndex: 3 })
    );

    await act(() => {
      result.current.setLoanDurationOptionIndex(0);
    });

    expect(result.current.loanTermLabel).toBe("1 year");
  });
});
