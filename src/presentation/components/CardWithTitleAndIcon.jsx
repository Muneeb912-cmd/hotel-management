import React from "react";
import { View, useColorScheme } from "react-native";
import { Card, IconButton, Text } from "react-native-paper";
import IconText from "./IconText";
import Feather from "@expo/vector-icons/Feather";

const CardWithTitleAndIcon = ({ title,subtitle, icon, onPress }) => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  return (
    <Card
      style={{
        margin: 5,
        borderWidth: 1,
        borderColor: "gray",
      }}
      onPress={() => {
        onPress();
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
            <Text style={{fontSize:18,fontWeight:"bold"}}>{title}</Text>
            <Text>{subtitle}</Text>
          </View>
          <IconButton
            icon={() => (
              <Feather
                name={icon}
                size={18}
                color={isDarkTheme === true ? "white" : "black"}
              />
            )}
            onPress={() => {}}
            size={10}
          />
        </View>
      </Card.Content>
    </Card>
  );
};

export default CardWithTitleAndIcon;
