import { render, screen } from "@testing-library/react-native";
import LoanCalculatorCard from "./LoanCalculatorCard";

describe("LoanCalculatorCard", () => {
  it("renders the formatted amount, term, rate and repayment for the given props", async () => {
    await render(
      <LoanCalculatorCard
        loanAmount={7500}
        onLoanAmountChange={jest.fn()}
        minLoanAmount={1000}
        maxLoanAmount={20000}
        loanAmountStep={100}
        loanDurationOptionIndex={3}
        onLoanDurationOptionIndexChange={jest.fn()}
        maxLoanDurationOptionIndex={8}
        loanTermLabel="2½ years"
        interestRate={0.1}
        monthlyRepayment={283.6}
      />
    );

    expect(screen.getByText("£7,500.00")).toBeTruthy();
    expect(screen.getByText("2½ years")).toBeTruthy();
    expect(screen.getByText("10%")).toBeTruthy();
    expect(screen.getByText("£284")).toBeTruthy();
  });
});
