import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  View,
  useColorScheme,
  Modal,
  Dimensions,
} from "react-native";
import {
  Card,
  Text,
  Button,
  Divider,
  Avatar,
  TextInput,
  Portal,
  Provider,
} from "react-native-paper";
import { useNavigation, useRoute } from "@react-navigation/native";

// Sample data
const userBillingData = [
  {
    id: 1,
    user_id: 1,
    expenses: [
      { id: 1, expense_name: "Hotel Rent", expense_amount: 8000 },
      { id: 2, expense_name: "Tea", expense_amount: 500 },
      { id: 3, expense_name: "Lunch", expense_amount: 3200 },
    ],
    price: 100,
    hotel_id: 1,
    hotel_name: "Test Hotel",
    hotel_room_id: 2,
    check_in_date_time: "Jan 21 18",
    check_out_date_time: "Jan 21 18",
  },
];

const userData = [
  {
    user_id: 1,
    user_name: "Muneeb",
    user_cnic: "123123123",
    user_stay_tenure: 3,
    user_phone: "123123123",
  },
];

const CheckOut = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const { item } = route.params;

  const user = userData.find((user) => user.user_id === item.user_id);
  const userBill = userBillingData.find(
    (bill) =>
      bill.user_id === item.user_id && bill.hotel_room_id === item.room_id
  );

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  // Add expense to userBill
  const handleAddExpense = () => {
    if (expenseTitle && expenseAmount) {
      userBill.expenses.push({
        id: userBill.expenses.length + 1,
        expense_name: expenseTitle,
        expense_amount: parseFloat(expenseAmount),
      });
      setExpenseTitle("");
      setExpenseAmount("");
      setModalVisible(false);
    }
  };

  // Render user billing details
  const UserBilling = ({ userBill }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.userName} numberOfLines={1}>
            {userBill.hotel_name} - Room {userBill.hotel_room_id}
          </Text>
          <Button
            icon="plus"
            mode="outlined"
            onPress={() => setModalVisible(true)}
          >
            Add Expense
          </Button>
        </View>
        <Text style={styles.subTitle}>
          Check-in: {userBill.check_in_date_time}
        </Text>
        <Text style={styles.subTitle}>
          Check-out: {userBill.check_out_date_time}
        </Text>
        <Divider style={styles.divider} />
        <Text style={styles.subTitle}>Expenses:</Text>
        {userBill.expenses.map((expense) => (
          <View style={styles.row} key={expense.id}>
            <Text>{expense.expense_name}</Text>
            <Text>{expense.expense_amount} PKR</Text>
          </View>
        ))}
        <Divider style={styles.divider} />
        <View style={styles.row}>
          <Text>Total:</Text>
          <Text>
            {userBill.price +
              userBill.expenses.reduce(
                (sum, expense) => sum + expense.expense_amount,
                0
              )}{" "}
            PKR
          </Text>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <Provider>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
            <Avatar.Image
              size={100}
              source={require("../../../../../assets/avatar_male.png")}
            />
            <View style={{ marginLeft: 20, flex: 1 }}>
              <Text style={styles.userName}>{user.user_name}</Text>
              <Divider style={{ height: 2 }} />
              <Text style={styles.subTitle}>CNIC: {user.user_cnic}</Text>
              <Text style={styles.subTitle}>
                Stay Tenure: {user.user_stay_tenure} days
              </Text>
              <Text style={styles.subTitle}>Phone: {user.user_phone}</Text>
            </View>
          </Card.Content>
        </Card>
        <UserBilling userBill={userBill} />
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Payment", { userBill })}
          style={styles.checkoutButton}
        >
          Continue to Payment
        </Button>
        {/* Modal for Adding Expense */}
        <Portal>
          <Modal
            visible={modalVisible}
            transparent={true}
            animationType="slide"
            onRequestClose={() => {
              setModalVisible(false);
            }}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Add Expense</Text>
                <TextInput
                  label="Expense Title"
                  onChangeText={setExpenseTitle}
                  style={styles.input}
                />
                <TextInput
                  label="Amount"
                  onChangeText={setExpenseAmount}
                  keyboardType="numeric"
                  style={styles.input}
                />
                <View style={{ flexDirection: "row" }}>
                  <Button
                    style={{ flex: 1, marginRight: 5 }}
                    mode="contained"
                    onPress={() => {
                      setModalVisible(false);
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    style={{ flex: 1, marginLeft: 5 }}
                    mode="contained"
                    onPress={handleAddExpense}
                  >
                    Add
                  </Button>
                </View>
              </View>
            </View>
          </Modal>
        </Portal>
      </View>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  card: {
    marginVertical: 8,
    borderRadius: 8,
    elevation: 2,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 16,
    marginVertical: 2,
    flexShrink: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  divider: {
    marginVertical: 8,
  },
  checkoutButton: {
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    marginBottom: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: Dimensions.get("window").width * 0.8,
    padding: 20,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "black",
  },
});

export default CheckOut;
