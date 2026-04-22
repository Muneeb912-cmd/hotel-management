import React, { useState } from "react";
import { View, useColorScheme } from "react-native";
import { Card, Divider, IconButton, Text } from "react-native-paper";
import HotelTags from "./HotelTags";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";

const RoomDetailsCard = ({ item }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  return (
    <Card style={{ margin: 5 }}>
      <Card.Content>
        <View>
          <View
            style={{
              marginBottom: 5,
            }}
          >
            <Text variant="titleLarge">Room ID: {item.room_id}</Text>
            <Text variant="titleSmall">Room Rent: {item.room_rent}</Text>
            <Text variant="titleSmall">
              Room Capacity: {item.room_capacity}
            </Text>
            <Divider style={{ height: 2, marginTop: 5 }} />
            {item.room_status !== "vacant" ? (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginVertical: 10,
                }}
              >
                <View>
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 20,
                      fontWeight: "bold",
                      textAlign: "center",
                    }}
                  >
                    Guest Name: {item.room_booked_by}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 16,
                    }}
                  >
                    Guest ID: {item.user_id}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 16,
                    }}
                  >
                    Booking ID: {item.booking_id}
                  </Text>
                </View>
                <IconButton
                  icon={() => (
                    <Feather
                      name="user"
                      size={18}
                      color={isDarkTheme === true ? "white" : "black"}
                    />
                  )}
                  onPress={() => {
                    navigation.navigate("UserProfile", { item });
                  }}
                  mode="contained-tonal"
                  size={10}
                />
              </View>
            ) : (
              <Text>No Booking yet!</Text>
            )}
          </View>

          <Divider style={{ height: 2 }} />
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ flex: 1 }}>
              <Text>Tags: </Text>
              <HotelTags tags={item.room_tags} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ marginTop: 5 }}>Facilities: </Text>
              <HotelTags tags={item.room_facilities} />
            </View>
          </View>
          <Divider style={{ height: 2 }} />
          {item.room_booked_by && (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-evenly",
                alignItems: "center",
                marginVertical: 10,
              }}
            >
              <View>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  Check-In
                </Text>
                <Text
                  numberOfLines={1}
                  style={{ fontSize: 16, textAlign: "center" }}
                >
                  {item.user_check_in}
                </Text>
              </View>
              <View>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  Check-Out
                </Text>
                <Text
                  numberOfLines={1}
                  style={{ fontSize: 16, textAlign: "center" }}
                >
                  {item.user_check_out}
                </Text>
              </View>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

export default RoomDetailsCard;
