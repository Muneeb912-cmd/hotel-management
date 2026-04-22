// If you are not familiar with React Navigation, check out the "Fundamentals" guide:
// https://reactnavigation.org/docs/getting-started
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UserAutentication from "../screens/Authentication/UserAutentication";
import LinkingConfiguration from "./LinkingConfiguration";
import HomeScreen from "../screens/Home/HomeScreen";
import ChatScreen from "../screens/ChatScreen/ChatScreen";
import AddHotel from "../screens/AddNewHotel/AddNewHotel";
import LocationPickerScreen from "../screens/AddNewHotel/SubScreens/LocationPickerScreen";
import RoomsManagement from "../screens/RoomsManagement/RoomsManagement";
import HotelStats from "../screens/HotelStats/HotelStats";
import Manage from "../screens/Check-In-out/Manage";
import QrScan from "../screens/Check-In-out/SubScreens/QrScan";
import PaymentScreen from "../screens/Check-In-out/SubScreens/PaymentScreen";
import CheckInScreen from "../screens/Check-In-out/CheckInScreen";
import CheckOutScreen from "../screens/Check-In-out/CheckOutScreen";
import UserProfile from "../screens/UserProfile/UserProfile";
import RoomDetails from "../screens/RoomDetails/RoomDetails";
import AddEditHotel from "../screens/AddEditHotelRooms/AddEditHotel";
import RoomInfo from "../screens/AddEditHotelRooms/SubScreens/RoomInfo";
import EditProfile from "../screens/EditProfile/EditProfile";

export default function Navigation({ colorScheme }) {
  //   const [isLoggedIn, setIsLoggedIn] = useState(null);

  //   useEffect(() => {
  //     const checkLoginStatus = async () => {
  //       try {
  //         const userData = await AsyncStorage.getItem("user_data");
  //         if (userData !== null) {
  //           setIsLoggedIn(true);
  //         } else {
  //           setIsLoggedIn(false);
  //         }
  //       } catch (error) {
  //         console.error("Error checking AsyncStorage:", error);
  //         setIsLoggedIn(false);
  //       }
  //     };

  //     checkLoginStatus();
  //   }, []);

  //   if (isLoggedIn === null) {
  //     return null;
  //   }

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <RootNavigator />
    </NavigationContainer>
  );
}

// A root stack navigator is often used for displaying modals on top of all other content
// Read more here: https://reactnavigation.org/docs/modal
const Stack = createStackNavigator();

function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={"UserAuthentication"}
    >
      <Stack.Screen
        name="UserAuthentication"
        component={UserAutentication}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChatScreen"
        component={ChatScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddHotel"
        component={AddHotel}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="LocationPickerScreen"
        component={LocationPickerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HotelRooms"
        component={RoomsManagement}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HotelStats"
        component={HotelStats}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ManageCheckInOut"
        component={Manage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ScanQr"
        component={QrScan}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="CheckOut" component={CheckOutScreen} />
      <Stack.Screen name="CheckIn" component={CheckInScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="UserProfile" component={UserProfile} />
      <Stack.Screen name="RoomDetails" component={RoomDetails} />
      <Stack.Screen name="AddEditHotel" component={AddEditHotel} />
      <Stack.Screen name="EditRoom" component={RoomInfo} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
    </Stack.Navigator>
  );
}
