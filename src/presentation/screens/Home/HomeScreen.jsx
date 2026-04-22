import React, { useState } from "react";
import {
  Alert,
  Animated,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { CurvedBottomBarExpo } from "react-native-curved-bottom-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import Home from "./SubScreens/Home";
import Bookings from "./SubScreens/Bookings";
import Chats from "./SubScreens/Chats";
import Settings from "./SubScreens/Settings";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [hasUnreadChats, setHasUnreadChats] = useState(true);
  const _renderIcon = (routeName, selectedTab) => {
    let icon = "";

    switch (routeName) {
      case "Home":
        icon = "home";
        break;
      case "Bookings":
        icon = "calendar";
        break;
      case "Chats":
        icon = "chatbubble-ellipses-outline";
        break;
      case "Settings":
        icon = "settings-outline";
        break;
    }

    return (
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={24}
          color={routeName === selectedTab ? "black" : "grey"}
        />
        {routeName === "Chats" && hasUnreadChats && (
          <View style={styles.badge} />
        )}
      </View>
    );
  };
  const renderTabBar = ({ routeName, selectedTab, navigate }) => {
    return (
      <TouchableOpacity
        onPress={() => navigate(routeName)}
        style={styles.tabbarItem}
      >
        {_renderIcon(routeName, selectedTab, hasUnreadChats)}
      </TouchableOpacity>
    );
  };

  return (
    <CurvedBottomBarExpo.Navigator
      type="DOWN"
      style={styles.bottomBar}
      shadowStyle={styles.shawdow}
      height={55}
      circleWidth={50}
      bgColor="white"
      initialRouteName="Home"
      borderTopLeftRight
      renderCircle={({ selectedTab, navigate }) => (
        <Animated.View style={styles.btnCircleUp}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const item = null;
              navigation.navigate("AddHotel", { item });
            }}
          >
            <Ionicons name={"add"} color="gray" size={25} />
          </TouchableOpacity>
        </Animated.View>
      )}
      tabBar={renderTabBar}
    >
      <CurvedBottomBarExpo.Screen
        name="Home"
        position="LEFT"
        component={() => <Home />}
        options={{ headerShown: false }}
      />
      <CurvedBottomBarExpo.Screen
        name="Bookings"
        component={() => <Bookings />}
        position="LEFT"
        options={{ headerShown: false }}
      />
      <CurvedBottomBarExpo.Screen
        name="Chats"
        position="RIGHT"
        component={() => <Chats />}
        options={{ headerShown: false }}
      />
      <CurvedBottomBarExpo.Screen
        name="Settings"
        position="RIGHT"
        component={() => <Settings />}
        options={{ headerShown: false }}
      />
    </CurvedBottomBarExpo.Navigator>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  shawdow: {
    shadowColor: "#DDDDDD",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  button: {
    flex: 1,
    justifyContent: "center",
  },
  bottomBar: {},
  btnCircleUp: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8E8E8",
    bottom: 30,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 1,
  },
  imgCircle: {
    width: 30,
    height: 30,
    tintColor: "gray",
  },
  tabbarItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  img: {
    width: 30,
    height: 30,
  },
  screen1: {
    flex: 1,
  },
  screen2: {
    flex: 1,
  },
  iconContainer: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 0,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "red",
  },
});
