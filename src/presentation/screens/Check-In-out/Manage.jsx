import React, { useState } from "react";
import { View, StyleSheet, useColorScheme, Dimensions } from "react-native";
import { Appbar, Button, Divider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import RoomGrid from "../../components/RoomGrid";
import FloorSelector from "../../components/FloorSelecter";

const Manage = () => {
  const navigation = useNavigation();
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const [hotelRoomData] = useState([
    {
      hotel_id: "1",
      hotel_name: "Hotel Transylvania",
      hotel_total_rooms: 5,
      hotel_available_rooms: 2,
      hotel_floors: 5,
      rooms: [
        {
          room_id: 1,
          room_category: ["Deluxe", "Standard"],
          room_capacity: 4,
          room_facilities: ["Wi-Fi", "TV", "AC"],
          room_status: "vacant",
          room_booked_by: "none",
          user_id: null,
          room_on_floor: 1,
        },
        {
          room_id: 2,
          room_category: ["Suite"],
          room_capacity: 2,
          room_facilities: ["Wi-Fi", "TV"],
          room_status: "occupied",
          room_booked_by: "Muneeb",
          user_id: 1,
          room_on_floor: 1,
        },
        {
          room_id: 3,
          room_category: ["Standard"],
          room_capacity: 3,
          room_facilities: ["Wi-Fi", "Fan"],
          room_status: "vacant",
          room_booked_by: "none",
          user_id: null,
          room_on_floor: 2,
        },
      ],
    },
  ]);

  const [selectedFloor, setSelectedFloor] = useState(1);
  const [menuVisible, setMenuVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const openModal = (room) => {
    setSelectedRoom(room);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedRoom(null);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Check-In & Check-Out" />
      </Appbar.Header>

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
          openModal={openModal}
          context={'check-in/out'}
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
  tabBar: {},
  indicator: { backgroundColor: "#ffffff" },
});

export default Manage;
