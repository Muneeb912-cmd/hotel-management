import React, { useEffect, useState } from "react";
import { Text, IconButton, Divider } from "react-native-paper";
import { View, StyleSheet, useColorScheme } from "react-native";
import { useNavigation, CommonActions } from "@react-navigation/native";
import ProfileCardLayout from "../../../components/ProfileCardLayout";
import ProfileSettings from "../../../components/ProfileSettings";
import { SafeAreaView } from "react-native-safe-area-context";
import Octicons from "@expo/vector-icons/Octicons";
import CustomAlertDialog from "../../../components/CustomAlertDialog";

const clearStackAndGoToLogin = (navigation) => {
  navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: "UserAuthentication" }],
    })
  );
};

const Settings = () => {
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";
  const [userData, setUserData] = useState({
    user_name: "Muneeb",
    user_phone: "1029384849",
    user_gender: "Male",
    user_cnic: "121212121121",
    user_cnic_photos: ["",""],
    user_profile_photo: "",
    user_gender: "Male",
    user_email: "muneeb@mail.com",
  });
  const navigation = useNavigation();

  const onSignout = () => {
    hideDialog();
    setTimeout(() => {
      clearStackAndGoToLogin(navigation);
    }, 500);
  };

  const [visible, setVisible] = React.useState(false);
  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);

  // const currentUser=useSelector((state) => state.users.currentUser)

  // useEffect(() => {
  //   getUserData();
  // }, []);

  // const getUserData = async () => {
  //   try {
  //     const value = await AsyncStorage.getItem("user_data");
  //     if (value !== null) {
  //       const parsedUserData = JSON.parse(value);
  //       setUserData(parsedUserData);
  //     }
  //   } catch (e) {
  //     throw e;
  //   }
  // };

  const navigateToEditProfile = () => {
    navigation.navigate("EditProfile", { userData });
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomAlertDialog
        visible={visible}
        showDialog={showDialog}
        hideDialog={hideDialog}
        title={"Confirm Signout?"}
        content={"Are you sure you want to sign out?"}
        action={onSignout}
      />
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Settings</Text>
        <IconButton
          icon={() => (
            <Octicons
              name="sign-out"
              size={24}
              color={isDarkTheme === true ? "white" : "black"}
            />
          )}
          size={20}
          onPress={() => {
            showDialog();
          }}
          mode="contained-tonal"
        />
      </View>
      <Divider style={{ marginVertical: 5, height: 2 }} />
      <View style={{ flex: 1, padding: 5 }}>
        <ProfileCardLayout
          userData={userData}
          navigateToEditProfile={navigateToEditProfile}
        />
        <ProfileSettings />
      </View>
    </SafeAreaView>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    flex: 1,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    paddingLeft: 50,
  },
  listContainer: {
    paddingBottom: 40,
  },
});
