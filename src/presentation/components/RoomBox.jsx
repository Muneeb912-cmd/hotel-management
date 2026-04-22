import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text, Button, Divider } from "react-native-paper";

const RoomBox = ({ item, context, navigation }) => (
  <Card
    style={[
      styles.roomBox,
      { borderColor: item.room_status === "occupied" ? "red" : "blue" },
    ]}
    onPress={() => {
      navigation.navigate("RoomDetails");
    }}
  >
    <Card.Content>
      <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
        Room ID: {item.room_id}
      </Text>
      <Divider style={{ height: 2, marginVertical: 3 }} />
      <Text style={styles.roomText}>Status: {item.room_status}</Text>
      {item.room_status === "vacant" ? (
        <Text style={styles.roomText}>
          Facilities: {item.room_facilities.join(", ")}
        </Text>
      ) : (
        <Text style={styles.roomText}>Occupied By: {item.room_booked_by}</Text>
      )}
      {context === "check-in/out" ? (
        <Button
          onPress={() => {
            if (item.room_status === "vacant") {
              navigation.navigate("CheckIn", { item });
            } else {
              navigation.navigate("CheckOut", { item });
            }
          }}
          mode="outlined"
          style={{ marginTop: 5 }}
        >
          {item.room_status === "vacant" ? "Check-In" : "Check-Out"}
        </Button>
      ) : null}
    </Card.Content>
  </Card>
);

const styles = StyleSheet.create({
  roomBox: {
    flex: 1,
    margin: 5,
    borderWidth: 2,
    borderRadius: 10,
  },
  roomText: {
    marginBottom: 5,
    textAlign: "center",
  },
});

export default RoomBox;
