import React from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions,useColorScheme } from "react-native";
import { Appbar, Card } from "react-native-paper";
import { TabView, SceneMap, TabBar } from "react-native-tab-view";
import StatsTab from "./SubScreens/StatsTab";
import ReviewsTab from "./SubScreens/ReviewsTab";
import SuggestionsTab from "./SubScreens/SuggestionsTab";
import {  useNavigation } from "@react-navigation/native";

const HotelStats = () => {
  const [index, setIndex] = React.useState(0);
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const navigation = useNavigation();
  const [routes] = React.useState([
    { key: "stats", title: "Stats" },
    { key: "reviews", title: "Reviews" },
    { key: "suggestions", title: "Suggestions" },
  ]);

  const renderScene = SceneMap({
    stats: StatsTab,
    reviews: ReviewsTab,
    suggestions: SuggestionsTab,
  });

  return (
    <View style={styles.container}>
      <Appbar.Header>
      <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Hotel Stats" />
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabContainer: { padding: 20 },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  chart: { borderRadius: 8, marginBottom: 20 },
  card: { marginBottom: 10 },
  tabBar: { },
  indicator: { backgroundColor: "#ffffff" },
});

export default HotelStats;
