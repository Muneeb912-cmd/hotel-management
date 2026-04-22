import React from "react";
import { FlatList, StyleSheet } from "react-native";
import RoomBox from "./RoomBox";

const RoomGrid = ({ rooms, selectedFloor, context, navigation }) => (
  <FlatList
    data={rooms.filter((room) => room.room_on_floor === selectedFloor)}
    renderItem={({ item }) => (
      <RoomBox item={item} context={context} navigation={navigation} />
    )}
    keyExtractor={(item) => item.room_id.toString()}
    numColumns={2}
    columnWrapperStyle={styles.rowSpaceBetween}
    contentContainerStyle={styles.gridContainer}
  />
);

const styles = StyleSheet.create({
  rowSpaceBetween: {
    justifyContent: "space-between",
  },
  gridContainer: {
    paddingBottom: 20,
  },
});

export default RoomGrid;
