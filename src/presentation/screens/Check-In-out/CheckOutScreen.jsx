import React from "react";
import { View, StyleSheet, useColorScheme, Dimensions } from "react-native";
import { Appbar,Text } from "react-native-paper";
import { useNavigation, useRoute } from "@react-navigation/native";
import CheckOut from "./SubScreens/CheckOut";


const CheckOutScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { item } = route.params;
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Check-Out" />
      </Appbar.Header>
      <CheckOut item={item} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
});

export default CheckOutScreen;
