import { SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";
import { useState } from "react";
import styles from "./HomeScreen.styles";
import LoanCalculatorCard from "@/app/navigation/HomeScreen/components/LoanCalculatorCard/LoanCalculatorCard";
import GetYourQuote from "@/app/navigation/HomeScreen/components/GetYourQuote/GetYourQuote";
import QuoteModal from "@/app/navigation/HomeScreen/components/QuoteModal/QuoteModal";
import { useLoanCalculator } from "@/hooks/useLoanCalculator";

const DEFAULT_LOAN_AMOUNT = 7500;
const DEFAULT_LOAN_DURATION_OPTION_INDEX = 3;

const HomeScreen = () => {
  const calculator = useLoanCalculator({
    initialLoanAmount: DEFAULT_LOAN_AMOUNT,
    initialLoanDurationOptionIndex: DEFAULT_LOAN_DURATION_OPTION_INDEX,
  });
  const [isQuoteModalVisible, setIsQuoteModalVisible] = useState(false);

  return (
    <>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.content}>
          <LoanCalculatorCard
            loanAmount={calculator.loanAmount}
            onLoanAmountChange={calculator.setLoanAmount}
            minLoanAmount={calculator.minLoanAmount}
            maxLoanAmount={calculator.maxLoanAmount}
            loanAmountStep={calculator.loanAmountStep}
            loanDurationOptionIndex={calculator.loanDurationOptionIndex}
            onLoanDurationOptionIndexChange={calculator.setLoanDurationOptionIndex}
            maxLoanDurationOptionIndex={calculator.maxLoanDurationOptionIndex}
            loanTermLabel={calculator.loanTermLabel}
            interestRate={calculator.interestRate}
            monthlyRepayment={calculator.monthlyRepayment}
          />
        </View>
      </SafeAreaView>

      <GetYourQuote onPress={() => setIsQuoteModalVisible(true)} />

      <QuoteModal
        visible={isQuoteModalVisible}
        onClose={() => setIsQuoteModalVisible(false)}
        loanAmount={calculator.loanAmount}
        loanTermLabel={calculator.loanTermLabel}
        interestRate={calculator.interestRate}
        monthlyRepayment={calculator.monthlyRepayment}
      />
    </>
  );
};

export default HomeScreen;
