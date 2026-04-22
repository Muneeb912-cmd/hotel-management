import { useNavigation } from "@react-navigation/native";
import React, { useState, useMemo, useCallback } from "react";
import {
  StyleSheet,
  View,
  useColorScheme,
  Dimensions,
  Modal,
  Image,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import {
  Appbar,
  Text,
  IconButton,
  Button,
  Portal,
  TextInput,
} from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import Feather from "@expo/vector-icons/Feather";
import RoomDetailsCard from "../../components/RoomDetailsCard";

const { width } = Dimensions.get("window");

const RoomDetails = () => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  const [roomData, setRoomData] = useState({
    room_id: 1,
    room_facilities: ["A/C", "Balcony", "Jacuzi"],
    room_tags: ["Delux", "Suit", "Noice"],
    room_booked_by: "Muneeb",
    user_name: "Muneeb",
    booking_id: 123,
    room_rent: "10000 PKR",
    room_category: ["Suite"],
    room_capacity: "4 Persons",
    user_id: 1,
    user_cnic: 12312312,
    user_phone: 213123123,
    user_check_in: "11/11/11",
    user_check_out: "11/11/11",
    user_expense_tab: [
      {
        id: 1,
        expense_name: "Lunch",
        expense_amount: 1000,
      },
      {
        id: 2,
        expense_name: "Tea",
        expense_amount: 500,
      },
    ],
    room_add_ons: ["extra matress"],
    room_images: [
      "data:image/jpeg;base64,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",
      "data:image/jpeg;base64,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",
      "data:image/jpeg;base64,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",
    ],
    room_status: "occupied",
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const totalAmount = useMemo(() => {
    const roomRent = parseInt(roomData.room_rent.replace(/\D/g, ""), 10);
    const updatedExpenseTab = [
      ...roomData.user_expense_tab,
      {
        expense_name: "Room Rent",
        expense_amount: roomRent,
      },
    ];
    return updatedExpenseTab.reduce(
      (total, expense) => total + expense.expense_amount,
      0
    );
  }, [roomData.user_expense_tab, roomData.room_rent]);

  const handleAddExpense = useCallback(() => {
    if (expenseTitle.trim() && expenseAmount.trim()) {
      setRoomData((prevState) => ({
        ...prevState,
        user_expense_tab: [
          ...prevState.user_expense_tab,
          {
            id: prevState.user_expense_tab.length + 1,
            expense_name: expenseTitle,
            expense_amount: parseFloat(expenseAmount),
          },
        ],
      }));
      setExpenseTitle("");
      setExpenseAmount("");
      setModalVisible(false);
    }
  }, [expenseTitle, expenseAmount]);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Hotel Rooms" />
      </Appbar.Header>
      <ScrollView>
        <View style={{ height: 250 }}>
          <Carousel
            loop
            width={width}
            height={250}
            autoPlay={true}
            data={roomData.room_images}
            scrollAnimationDuration={1000}
            renderItem={({ item }) => (
              <View style={styles.carouselItem}>
                <Image
                  source={{ uri: item }}
                  style={styles.carouselImage}
                  resizeMode="stretch"
                />
              </View>
            )}
          />
          <View style={styles.carouselIcons}>
            <IconButton
              icon={() => (
                <Feather
                  name="edit-3"
                  size={18}
                  color={isDarkTheme ? "white" : "black"}
                />
              )}
              size={15}
              mode="contained-tonal"
              onPress={() => {
                navigation.navigate("EditRoom", {
                  context: "Edit",
                  data: roomData,
                });
              }}
            />
          </View>
        </View>
        <View style={{ paddingHorizontal: 20 }}>
          <View style={styles.cardContainer}>
            <RoomDetailsCard item={roomData} />
          </View>
          {roomData.room_status !== "vacant" ? (
            <View style={{ top: -45, paddingHorizontal: 10 }}>
              <View style={styles.chargeRow}>
                <Text style={styles.expenseTitle}>Guest Expenses:</Text>
                <Button onPress={() => setModalVisible(true)}>
                  Add Expense
                </Button>
              </View>
              <View style={styles.chargeRow}>
                <Text style={styles.chargeDescription}>Room Rent</Text>
                <Text style={styles.chargeAmount}>
                  PKR {parseInt(roomData.room_rent.replace(/\D/g, ""), 10)}
                </Text>
              </View>
              {roomData.user_expense_tab.map((expense) => (
                <View key={expense.id} style={styles.chargeRow}>
                  <Text style={styles.chargeDescription}>
                    {expense.expense_name}
                  </Text>
                  <Text style={styles.chargeAmount}>
                    PKR {expense.expense_amount}
                  </Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalAmount}>PKR {totalAmount}</Text>
              </View>
            </View>
          ) : (
            <Text style={{ textAlign: "center", fontSize: 20 }}>
              No Booking Yet!
            </Text>
          )}
        </View>
      </ScrollView>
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
  );
};

export default RoomDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  carouselContainer: {
    position: "relative",
    flex: 1,
  },
  carouselItem: {
    flex: 1,
  },
  carouselImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  carouselIcons: {
    position: "absolute",
    top: 10,
    right: 10,
    flexDirection: "row",
  },
  cardContainer: {
    top: -45,
    zIndex: 1,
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
  expenseTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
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
