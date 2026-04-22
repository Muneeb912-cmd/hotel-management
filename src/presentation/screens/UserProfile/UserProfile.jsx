import React, { useEffect } from "react";
import {
  FlatList,
  StyleSheet,
  View,
  useColorScheme,
  ScrollView,
} from "react-native";
import { Card, Text, Divider, Avatar, Appbar } from "react-native-paper";
import { useNavigation, useRoute } from "@react-navigation/native";

const UserProfile = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useColorScheme();
  const isDarkTheme = theme === "dark";

  const { item } = route.params;
  const user = item;

  const mockHistory = [
    {
      id: "1",
      hotel_id: 1,
      hotel_name: "Hotel Sindbad",
      stayDuration: "3 days",
      checkInDate: "2023-11-01",
      checkOutDate: "2023-11-04",
    },
    {
      id: "2",
      hotel_id: 3,
      hotel_name: "Hotel Hunza",
      stayDuration: "5 days",
      checkInDate: "2023-10-15",
      checkOutDate: "2023-10-20",
    },
    {
      id: "3",
      hotel_id: 2,
      hotel_name: "Hotel Transylvania",
      stayDuration: "2 days",
      checkInDate: "2023-09-10",
      checkOutDate: "2023-09-12",
    },
  ];

  // Render user info card
  const UserInfoCard = ({ user }) => (
    <Card style={styles.card}>
      <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
        <Avatar.Image
          size={100}
          source={require("../../../../assets/avatar_male.png")}
        />
        <View style={{ marginLeft: 20, flex: 1 }}>
          <Text style={styles.userName}>{user.user_name}</Text>
          <Divider style={{ height: 2 }} />
          <Text style={styles.subTitle}>CNIC: {user.user_cnic}</Text>
          <Text style={styles.subTitle}>
            Stay Tenure: {user.user_stay_tenure} days
          </Text>
          <Text style={styles.subTitle}>Phone: {user.user_phone}</Text>
        </View>
      </Card.Content>
    </Card>
  );

  // Render individual history item
  const renderHistoryItem = ({ item }) => (
    <Card style={styles.historyCard}>
      <Card.Content>
        <Text style={styles.historyTitle}>Hotel: {item.hotel_name}</Text>
        <Text style={styles.historySubTitle}>
          <Text style={{ fontWeight: "bold" }}>Stay Duration: </Text>
          {item.stayDuration}
        </Text>
        <Divider style={styles.divider} />
        <Text style={styles.historySubTitle}>Check-In: {item.checkInDate}</Text>
        <Text style={styles.historySubTitle}>
          Check-Out: {item.checkOutDate}
        </Text>
      </Card.Content>
    </Card>
  );

  const UserHistory = ({ history }) => (
    <View style={{ padding: 15 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>User History</Text>
      <Divider style={{ height: 2 }} />
      <FlatList
        data={history}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );

  // Render the checkout screen content
  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction
          onPress={() => {
            navigation.pop();
          }}
          color={isDarkTheme ? "white" : "black"}
        />
        <Appbar.Content title="Profile" />
      </Appbar.Header>
      <View contentContainerStyle={styles.scrollContainer}>
        <UserInfoCard user={user} />
        <UserHistory history={mockHistory} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 16,
  },
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2,
  },
  historyCard: {
    marginVertical: 4,
    marginHorizontal: 8,
    borderRadius: 8,
    elevation: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 16,
    marginVertical: 2,
    flexShrink: 1,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  historySubTitle: {
    fontSize: 16,
    marginVertical: 2,
  },
  divider: {
    height:2,
    marginVertical: 2,
  },
  listContainer: {
    paddingVertical: 8,
  },
});

export default UserProfile;
