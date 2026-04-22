import React, { useEffect, useState } from "react";
import { View, useColorScheme,useWindowDimensions } from "react-native";
import { Card, Divider, Text, IconButton } from "react-native-paper";
import IconText from "./IconText";
import Feather from "@expo/vector-icons/Feather";

const HotelListCardLayout = ({ item, setSelectedItem }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const { width } = useWindowDimensions();
  return (
    <Card
      style={{
        margin: 5,
        borderWidth: 1,
        borderColor: "gray",
        width:width-80
      }}
      onPress={() => {
        setSelectedItem(item);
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
                name="trash"
                size={18}
                color={isDarkTheme === true ? "white" : "black"}
              />
            )}
            onPress={()=>{}}
            mode="contained-tonal"
            size={10}
          />
        </View>
        <Divider style={{ height: 2, marginBottom: 8 }} />
        <IconText text={item.address} icon={"location-dot"} />
      </Card.Content>
    </Card>
  );
};

export default HotelListCardLayout;
