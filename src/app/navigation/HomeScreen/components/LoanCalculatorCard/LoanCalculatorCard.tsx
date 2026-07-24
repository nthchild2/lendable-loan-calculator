import Slider from "@/components/Slider/Slider";
import { Text, View } from "react-native";
import { formatCurrency } from "@/utils/formatCurrency";
import styles from "./LoanCalculatorCard.styles";

interface LoanCalculatorCardProps {
  loanAmount: number;
  onLoanAmountChange: (value: number) => void;
  minLoanAmount: number;
  maxLoanAmount: number;
  loanAmountStep: number;
  loanDurationOptionIndex: number;
  onLoanDurationOptionIndexChange: (value: number) => void;
  maxLoanDurationOptionIndex: number;
  loanTermLabel: string;
  interestRate: number;
  monthlyRepayment: number;
}

const LoanCalculatorCard = ({
  loanAmount,
  onLoanAmountChange,
  minLoanAmount,
  maxLoanAmount,
  loanAmountStep,
  loanDurationOptionIndex,
  onLoanDurationOptionIndexChange,
  maxLoanDurationOptionIndex,
  loanTermLabel,
  interestRate,
  monthlyRepayment,
}: LoanCalculatorCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.topSection}>
        <View style={styles.field}>
          <View style={styles.row}>
            <Text style={styles.label}>I want to borrow</Text>
            <Text style={styles.value}>{formatCurrency(loanAmount, 2)}</Text>
          </View>
          <Slider
            value={loanAmount}
            onValueChange={onLoanAmountChange}
            minimumValue={minLoanAmount}
            maximumValue={maxLoanAmount}
            step={loanAmountStep}
            accessibilityLabel="Loan amount"
            accessibilityValue={{ text: formatCurrency(loanAmount, 2) }}
          />
        </View>

        <View style={styles.field}>
          <View style={styles.row}>
            <Text style={styles.label}>over</Text>
            <Text style={styles.value}>{loanTermLabel}</Text>
          </View>
          <Slider
            value={loanDurationOptionIndex}
            onValueChange={onLoanDurationOptionIndexChange}
            minimumValue={0}
            maximumValue={maxLoanDurationOptionIndex}
            step={1}
            accessibilityLabel="Loan term"
            accessibilityValue={{ text: loanTermLabel }}
          />
        </View>
      </View>

      <View style={styles.resultsSection}>
        <View
          style={styles.resultColumn}
          accessible
          accessibilityLabel={`Interest rate, ${Math.round(interestRate * 100)}%`}
        >
          <Text style={styles.resultValue}>{Math.round(interestRate * 100)}%</Text>
          <Text style={styles.resultLabel}>Interest rate</Text>
        </View>
        <View
          style={styles.resultColumn}
          accessible
          accessibilityLabel={`Monthly repayment, ${formatCurrency(Math.round(monthlyRepayment))}`}
        >
          <Text style={styles.resultValue}>{formatCurrency(Math.round(monthlyRepayment))}</Text>
          <Text style={styles.resultLabel}>Monthly repayment</Text>
        </View>
      </View>
    </View>
  );
};

export default LoanCalculatorCard;
