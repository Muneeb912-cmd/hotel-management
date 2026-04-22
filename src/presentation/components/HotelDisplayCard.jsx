import React, { useState } from "react";
import { View, useColorScheme } from "react-native";
import { Button, Card, Divider, IconButton, Text } from "react-native-paper";
import HotelRating from "./HotelRating";
import HotelTags from "./HotelTags";
import IconText from "./IconText";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const HotelDisplayCard = ({ item, navigateToRoomManagement }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  return (
    <Card style={{ margin: 5 }} >
      <Card.Content>
        <View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text variant="titleLarge">{item.hotel_name}</Text>
              <Text variant="bodyMedium">{item.punch_line}</Text>
              <HotelRating ratingValue={item.rating} isdisabled={true} />
            </View>
            <IconButton
              icon={() => (
                <Ionicons
                  name="stats-chart"
                  size={20}
                  color={isDarkTheme === true ? "white" : "black"}
                />
              )}
              size={20}
              mode="contained-tonal"
              onPress={() => {navigation.navigate("HotelStats")}}
            />
          </View>

          <Text>Tags: </Text>
          <HotelTags tags={item.tags} />
          <Divider style={{ height: 2 }} />
          <Button mode="text" onPress={navigateToRoomManagement}>Manage Rooms</Button>
          <Divider style={{ height: 2 }} />
          <View
            style={{
              margin: 10,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <IconText text={`Floors: ${item.floors}`} icon={"building"} />
            <IconText
              text={`Rooms: ${item.available_rooms}/${item.total_rooms}`}
              icon={"bed"}
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

export default HotelDisplayCard;
