import React, { useEffect, useState } from "react";
import { View, useColorScheme,Modal } from "react-native";
import { Card, Divider, Text, IconButton } from "react-native-paper";
import Feather from "@expo/vector-icons/Feather";

const BookingRequestCardLayout = ({ item, setSelectedRequest,setModalVisible }) => {
  
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const calculateDays = (checkInDate, checkOutDate) => {
    // Parse the date strings into Date objects
    const checkIn = new Date(
      checkInDate.split("/")[2], // Year
      checkInDate.split("/")[1] - 1, // Month (0-indexed)
      checkInDate.split("/")[0] // Day
    );
  
    const checkOut = new Date(
      checkOutDate.split("/")[2],
      checkOutDate.split("/")[1] - 1,
      checkOutDate.split("/")[0]
    );
  
    // Calculate the difference in milliseconds
    const differenceInMillis = checkOut - checkIn;
  
    // Convert milliseconds to days
    const differenceInDays = differenceInMillis / (1000 * 60 * 60 * 24);
  
    return differenceInDays;
  };

  

  return (
    <Card
      style={{
        margin: 5,
        borderWidth: 1,
        borderColor: "gray",
      }}
      onPress={() => {
        setSelectedRequest(item);
      }}
      onStartShouldSetResponder={() => true}
    >
      <Card.Content>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flex: 1, paddingRight: 10, justifyContent: "center" }}>
            <Text variant="titleLarge">{item.hotel_name}</Text>
          </View>
          <IconButton
            icon={() => (
              <Feather
                name="x"
                size={18}
                color={isDarkTheme === true ? "white" : "black"}
              />
            )}
            onPress={() => {setModalVisible(true)}}
            mode="contained-tonal"
            size={10}
          />
        </View>
        <Divider style={{ height: 2, marginBottom: 8 }} />
        <Text>Booking Request By: {item.user_name}</Text>
        <Text>Requested Room ID: {item.hotel_room_id}</Text>
        <Text>Stay Tenure: {calculateDays(item.user_check_in_date, item.user_check_out_date)} days</Text>
      </Card.Content>
    </Card>
  );
};

export default BookingRequestCardLayout;
