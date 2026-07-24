import { Modal, Text, View } from "react-native";
import Button from "@/components/Button/Button";
import { formatCurrency } from "@/utils/formatCurrency";
import styles from "./QuoteModal.styles";

interface QuoteModalProps {
  visible: boolean;
  onClose: () => void;
  loanAmount: number;
  loanTermLabel: string;
  interestRate: number;
  monthlyRepayment: number;
}

const QuoteModal = ({
  visible,
  onClose,
  loanAmount,
  loanTermLabel,
  interestRate,
  monthlyRepayment,
}: QuoteModalProps) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title} accessibilityRole="header">
            We'll email you your quote
          </Text>

          <View style={styles.details}>
            <View
              style={styles.row}
              accessible
              accessibilityLabel={`Loan amount, ${formatCurrency(loanAmount, 2)}`}
            >
              <Text style={styles.label}>Loan amount</Text>
              <Text style={styles.value}>{formatCurrency(loanAmount, 2)}</Text>
            </View>
            <View style={styles.row} accessible accessibilityLabel={`Term, ${loanTermLabel}`}>
              <Text style={styles.label}>Term</Text>
              <Text style={styles.value}>{loanTermLabel}</Text>
            </View>
            <View
              style={styles.row}
              accessible
              accessibilityLabel={`Interest rate, ${Math.round(interestRate * 100)}%`}
            >
              <Text style={styles.label}>Interest rate</Text>
              <Text style={styles.value}>{Math.round(interestRate * 100)}%</Text>
            </View>
            <View
              style={styles.row}
              accessible
              accessibilityLabel={`Monthly repayment, ${formatCurrency(Math.round(monthlyRepayment))}`}
            >
              <Text style={styles.label}>Monthly repayment</Text>
              <Text style={styles.value}>{formatCurrency(Math.round(monthlyRepayment))}</Text>
            </View>
          </View>

          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
};

export default QuoteModal;
