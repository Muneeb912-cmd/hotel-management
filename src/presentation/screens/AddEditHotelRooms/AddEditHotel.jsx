import React, { useState } from "react";
import { Text, Appbar } from "react-native-paper";
import { View, useColorScheme, StyleSheet,Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { TabView, SceneMap, TabBar } from "react-native-tab-view";
import RoomsList from "./SubScreens/RoomsList";
import RoomInfo from "./SubScreens/RoomInfo";

const AddEditHotel = () => {
  const navigation = useNavigation();
  const [index, setIndex] = React.useState(0);
  const route = useRoute();
  const { floors } = route.params;
  const floorsCount = floors;
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const [routes] = React.useState([
    { key: "room", title: "Room Info." },
    { key: "roomsList", title: "Rooms List" },
  ]);

  const renderScene = SceneMap({
    room: () => <RoomInfo context="add" />,
    roomsList: RoomsList,
  });

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Add Roooms" />
      </Appbar.Header>
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: Dimensions.get("window").width }}
        renderTabBar={(props) => (
          <TabBar
            {...props}
            style={styles.tabBar}
            indicatorStyle={styles.indicator}
          />
        )}
      />
    </View>
  );
};

export default AddEditHotel;

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabContainer: { padding: 20 },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  chart: { borderRadius: 8, marginBottom: 20 },
  card: { marginBottom: 10 },
  tabBar: {},
  indicator: { backgroundColor: "#ffffff" },
});
