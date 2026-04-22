import React, { useState } from "react";
import { View, useColorScheme, StyleSheet } from "react-native";
import { Appbar, Divider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import FloorSelector from "../../components/FloorSelecter";
import RoomGrid from "../../components/RoomGrid";

export const RoomsManagement = () => {
  const navigation = useNavigation();
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const [hotelRoomData] = useState([
    {
      hotel_id: "1",
      hotel_name: "Hotel Transylvania",
      hotel_total_rooms: 5,
      hotel_available_rooms: 2,
      hotel_floors: 4,
      rooms: [
        {
          room_id: 1,
          room_category: ["Deluxe", "Standard"],
          room_capacity: 4,
          room_facilities: ["Wi-Fi", "TV", "AC"],
          room_status: "vacant",
          room_booked_by: "none",
          room_on_floor: 1,
          user_id: 1,
          user_name: "Ali",
          user_cnic: "123456789",
          user_phone: "12345678",
        },
        {
          room_id: 2,
          room_category: ["Suite"],
          room_capacity: 2,
          room_facilities: ["Wi-Fi", "TV"],
          room_status: "occupied",
          room_booked_by: "John Doe",
          room_on_floor: 1,
          user_name: "Ali",
          user_id: 2,
          user_cnic: "123456789",
          user_phone: "12345678",
        },
        {
          room_id: 3,
          room_category: ["Standard"],
          room_capacity: 3,
          room_facilities: ["Wi-Fi", "Fan"],
          room_status: "vacant",
          room_booked_by: "none",
          room_on_floor: 2,
          user_id: 3,
          user_name: "Ali",
          user_cnic: "123456789",
          user_phone: "12345678",
        },
      ],
    },
  ]);

  const [selectedFloor, setSelectedFloor] = useState(1);
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Hotel Rooms" />
        <Appbar.Action
          icon="plus"
          onPress={() => {
            const floors=hotelRoomData[0].hotel_floors
            navigation.navigate("AddEditHotel", { floors });
          }}
          color={isDarkTheme ? "white" : "black"}
        />
      </Appbar.Header>

      {/* Content */}

      <View style={{ padding: 20 }}>
        <FloorSelector
          selectedFloor={selectedFloor}
          totalFloors={hotelRoomData[0].hotel_floors}
          menuVisible={menuVisible}
          setMenuVisible={setMenuVisible}
          setSelectedFloor={setSelectedFloor}
        />
        <Divider style={styles.divider} />
        <RoomGrid
          rooms={hotelRoomData[0].rooms}
          selectedFloor={selectedFloor}
          navigation={navigation}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  rowSpaceBetween: {
    justifyContent: "space-between",
  },
  title: {
    fontWeight: "bold",
  },
  divider: {
    height: 2,
  },
  gridContainer: {
    paddingBottom: 20,
  },
  roomBox: {
    flex: 1,
    margin: 5,
    borderWidth: 2,
    borderRadius: 10,
  },
  roomText: {
    marginBottom: 5,
  },
});

export default RoomsManagement;
