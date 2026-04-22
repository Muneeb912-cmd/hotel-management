import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import {
  Appbar,
  Text,
  Button,
  RadioButton,
  TextInput,
  Card,
  Divider,
} from "react-native-paper";

const PaymentScreen = ({ route, navigation }) => {
  const { userBill } = route.params;

  // Dummy data for additional charges (example charges added here)
  const charges = [
    { id: "1", description: "Service Charges", amount: 500 },
    { id: "3", description: "Tip", amount: 0 },
  ];

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cashPaid, setCashPaid] = useState("");

  const totalAmount = charges.reduce(
    (sum, charge) => sum + (parseFloat(charge.amount) || 0), // Sum additional charges
    userBill.price +
      userBill.expenses.reduce(
        (expenseSum, expense) =>
          expenseSum + (parseFloat(expense.expense_amount) || 0), // Sum expenses
        0
      )
  );

  const handlePayment = () => {
    if (paymentMethod === "cash" && parseFloat(cashPaid) < totalAmount) {
      alert("Insufficient cash paid. Please enter the correct amount.");
      return;
    }

    const changeToReturn =
      paymentMethod === "cash" ? parseFloat(cashPaid) - totalAmount : 0;
    alert(
      `Payment successful for ${userBill.hotel_name} via ${paymentMethod}.\n${
        changeToReturn > 0
          ? `Change to return: PKR ${changeToReturn.toFixed(2)}`
          : ""
      }`
    );
    navigation.goBack(); // Go back after payment
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Payment Screen" />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Bill Summary Card */}
        <Card style={styles.billCard}>
          <Card.Content>
            <Text style={styles.title}>Bill Summary</Text>
            <Text style={styles.userBillName}>
              Hotel: {userBill.hotel_name} (Room {userBill.hotel_room_id})
            </Text>
            <Text style={styles.userBillName}>
             Base Charges: PKR 100
            </Text>
            <Text style={styles.checkInOutDetails}>
              Check-in: {userBill.check_in_date_time} - Check-out:{" "}
              {userBill.check_out_date_time}
            </Text>

            {/* User Expenses */}
            {userBill.expenses && userBill.expenses.length > 0 && (
              <>
                <Text style={styles.expenseTitle}>Expenses:</Text>
                {userBill.expenses.map((expense) => (
                  <View key={expense.id} style={styles.chargeRow}>
                    <Text style={styles.chargeDescription}>
                      {expense.expense_name}
                    </Text>
                    <Text style={styles.chargeAmount}>
                      PKR {expense.expense_amount}
                    </Text>
                  </View>
                ))}
              </>
            )}

            {/* Additional Charges */}
            {charges.map((charge) => (
              <View key={charge.id} style={styles.chargeRow}>
                <Text style={styles.chargeDescription}>
                  {charge.description}
                </Text>
                <Text style={styles.chargeAmount}>PKR {charge.amount}</Text>
              </View>
            ))}

            {/* Total Amount */}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>PKR {totalAmount}</Text>
            </View>

            {/* Cash Payment */}
            {paymentMethod === "cash" && (
              <>
                <View>
                  <Text style={styles.inputLabel}>Enter Amount Paid:</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter cash amount"
                    keyboardType="numeric"
                    value={cashPaid}
                    onChangeText={setCashPaid}
                  />
                </View>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Change Amount</Text>
                  <Text style={styles.totalAmount}>
                    ${parseFloat(cashPaid) - totalAmount}
                  </Text>
                </View>
              </>
            )}
          </Card.Content>
        </Card>

        {/* Payment Method Section */}
        <View style={styles.paymentContainer}>
          <Text style={styles.title}>Select Payment Method</Text>
          <RadioButton.Group
            onValueChange={(newValue) => setPaymentMethod(newValue)}
            value={paymentMethod}
          >
            <RadioButton.Item label="Card" value="card" />
            <RadioButton.Item label="Online" value="online" />
            <RadioButton.Item label="Cash" value="cash" />
          </RadioButton.Group>

          <Button
            mode="contained"
            onPress={handlePayment}
            style={styles.payButton}
            disabled={paymentMethod === "cash" && !cashPaid}
          >
            Complete Payment
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  billCard: {
    marginBottom: 20,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  userBillName: {
    fontSize: 16,
  },
  userBillPrice: {
    fontSize: 16,
    marginTop: 5,
  },
  checkInOutDetails: {
    fontSize: 14,
    marginVertical: 5,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
  chargeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  chargeDescription: {
    fontSize: 14,
  },
  chargeAmount: {
    fontSize: 14,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    paddingTop: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },
  paymentContainer: {
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 16,
    marginVertical: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  payButton: {
    marginTop: 20,
  },
});

export default PaymentScreen;
