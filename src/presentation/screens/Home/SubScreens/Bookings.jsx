import React, { useState } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import {
  Text,
  IconButton,
  Divider,
  Button,
  TextInput,
  Card,
  Modal,
  Portal,
  Provider,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "../../../components/SeachBar";
import BookingDisplayCard from "../../../components/BookingDisplayCard";
import BookingRequestCardLayout from "../../../components/BookingRequestCardLayout";
import { useNavigation } from "@react-navigation/native";

const Bookings = () => {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [disapprovalReason, setDisapprovalReason] = useState("");
  const navigation = useNavigation();

  const handleSearch = (query) => {
    const filtered = bookingData.filter((item) =>
      item.user_cnic.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const handleClear = () => {
    setFilteredData(bookingData);
  };

  const [bookingData, setBookingData] = useState([
    {
      id: 1,
      user_id: "User 123",
      user_name: "Muneeb",
      user_cnic: "123456789",
      user_phone: "12345678",
      user_image: "",
      user_check_in_date: "21/11/24",
      user_check_out_date: "23/11/24",
      booking_dates: "21/11/24 - 23/11/24",
      hotel_id: "199",
      hotel_name: "Hotel Hunza",
      hotel_room_id: "2",
      hotel_room_category: "Normal",
      hotel_room_features: ["Balcony", "2 Double Bed"],
      hotel_room_images: ["Image 1", "Image 2", "Image 3", "Image 4"],
      hotel_room_rent: "8500",
      proposed_rent_by_customer: "6000",
      proposed_rent_by_manager: "7000",
      booking_status: "pending_approval",
      advance_payment_required: 1750, // 25% of proposed_rent_by_manager
      advance_payment_made: false,
      cancellation_refund: 1050, // 15% of advance payment
      payment_method: "Bank Transfer",
      payment_proof: null, // Empty until proof is uploaded
      payment_status: "pending",
      payment_date: null,
      booking_created_at: "2024-11-20T10:00:00Z",
      booking_approved_at: null,
      booking_canceled_at: null,
      notifications: {
        approval_sent: false,
        payment_reminder_sent: false,
        cancellation_confirmation_sent: false,
      },
      user_comments: "",
      manager_comments: "",
      booking_canceled: false,
      room_released: false,
    },
    {
      id: 2,
      user_id: "New User",
      user_name: "Ali",
      user_cnic: "123456789",
      user_phone: "12345678",
      user_image: "",
      user_check_in_date: "22/11/24",
      user_check_out_date: "26/11/24",
      booking_dates: "21/11/24 - 23/11/24",
      hotel_id: "199",
      hotel_name: "Hotel Hunza",
      hotel_room_id: "2",
      hotel_room_category: "Normal",
      hotel_room_features: ["Balcony", "2 Double Bed"],
      hotel_room_images: ["Image 1", "Image 2", "Image 3", "Image 4"],
      hotel_room_rent: "8500",
      proposed_rent_by_customer: "65000",
      proposed_rent_by_manager: "7000",
      booking_status: "pending_approval",
      advance_payment_required: 1750, // 25% of proposed_rent_by_manager
      advance_payment_made: false,
      cancellation_refund: 1050, // 15% of advance payment
      payment_method: "Bank Transfer",
      payment_proof: null, // Empty until proof is uploaded
      payment_status: "pending",
      payment_date: null,
      booking_created_at: "2024-11-20T10:00:00Z",
      booking_approved_at: null,
      booking_canceled_at: null,
      notifications: {
        approval_sent: false,
        payment_reminder_sent: false,
        cancellation_confirmation_sent: false,
      },
      user_comments: "",
      manager_comments: "",
      booking_canceled: false,
      room_released: false,
    },
  ]);
  
  const [selectedRequest, setSelectedRequest] = useState(bookingData[0]);
  const [filteredData, setFilteredData] = useState(bookingData);

  const footerElement = () => {
    return <View style={{ marginVertical: 35 }}></View>;
  };

  const handleDisapprove = () => {
    console.log(`Disapproval Reason: ${disapprovalReason}`);
    setModalVisible(false);
  };

  return (
    <Provider>
      <SafeAreaView style={styles.container}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Bookings</Text>
        </View>
        <Divider style={{ marginVertical: 8, height: 2 }} />
        <BookingDisplayCard item={selectedRequest} navigation={navigation}/>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: "bold" }}>
            Booking Requests{" "}
          </Text>
          <IconButton
            icon={isSearchOpen ? "close" : "magnify"}
            size={20}
            onPress={() => {
              setSearchOpen(!isSearchOpen);
              handleClear();
            }}
            mode="contained-tonal"
          />
        </View>
        <Divider style={{ marginVertical: 5, height: 2 }} />
        {isSearchOpen && (
          <SearchBar
            placeholder={"Search User (CNIC)"}
            onSearch={handleSearch}
            onClear={handleClear}
          />
        )}
        <FlatList
          style={styles.listContainer}
          data={filteredData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <BookingRequestCardLayout
              item={item}
              setModalVisible={setModalVisible}
              setSelectedRequest={setSelectedRequest}
            />
          )}
          ListFooterComponent={footerElement}
        />
        <Portal>
          <Modal
            visible={isModalVisible}
            onDismiss={() => setModalVisible(false)}
            contentContainerStyle={styles.modalContainer}
          >
            <Card>
              <Card.Content>
                <Text variant="titleMedium" style={{ marginBottom: 16 }}>
                  Reason for Disapproval
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your reason"
                  value={disapprovalReason}
                  onChangeText={setDisapprovalReason}
                />
                <View style={styles.buttonContainer}>
                  <Button
                    mode="outlined"
                    onPress={() => setModalVisible(false)}
                    style={styles.button}
                  >
                    Cancel
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleDisapprove}
                    style={styles.button}
                  >
                    Submit
                  </Button>
                </View>
              </Card.Content>
            </Card>
          </Modal>
        </Portal>
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    alignSelf: "center",
  },
  listContainer: {
    marginBottom: 40,
  },
  modalContainer: {
    margin: 20,
    padding: 20,
    borderRadius: 8,
    elevation: 5,
  },
  input: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
});

export default Bookings;
